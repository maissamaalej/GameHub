import pandas as pd
import requests
from flask import Flask, request, jsonify
from sklearn.cluster import KMeans
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.metrics import silhouette_score

app = Flask(__name__)

def load_data():
    try:
        response = requests.get("http://backend:8081/api/commande/historique-commandes")
        response.raise_for_status()
        data = response.json()
        if not data:
            print("⚠️ Aucune donnée reçue.")
            return pd.DataFrame(columns=['user_id', 'game_id'])
        df = pd.DataFrame(data)
        df['user_id'] = df['user_id'].astype(int)
        df['game_id'] = df['game_id'].astype(int)
        return df
    except Exception as e:
        print(f"Erreur API : {e}")
        return pd.DataFrame(columns=['user_id', 'game_id'])

# Initialisation
mlb = MultiLabelBinarizer()
user_game = pd.DataFrame()
user_game_matrix = []
kmeans_model = None
clusters = []

def compute_clusters(df, k_min=2, k_max=6):
    global user_game, user_game_matrix, kmeans_model, clusters

    if df.empty:
        print("Aucune donnée pour les clusters.")
        return

    user_game = df.groupby('user_id')['game_id'].apply(set).reset_index()
    user_game_matrix = mlb.fit_transform(user_game['game_id'])

    best_score = -1
    best_k = 2
    best_model = None
    best_clusters = None

    for k in range(k_min, min(k_max + 1, len(user_game_matrix))):
        model = KMeans(n_clusters=k, random_state=42, n_init=10)
        labels = model.fit_predict(user_game_matrix)
        score = silhouette_score(user_game_matrix, labels)
        print(f" k={k} - Silhouette Score: {score:.4f}")
        if score > best_score:
            best_score = score
            best_k = k
            best_model = model
            best_clusters = labels

    print(f"\n Meilleur k = {best_k} avec un Silhouette Score de {best_score:.4f}")

    kmeans_model = best_model
    clusters = best_clusters
    user_game['cluster'] = clusters

    print("Clustering final terminé.")
    print(user_game[['user_id', 'cluster']])


@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json()
    user_id = data.get("user_id")

    df = load_data()
    compute_clusters(df)

    if df.empty or user_id is None:
        return jsonify([])

    if user_id not in user_game['user_id'].values:
        return jsonify([])

    cluster_id = user_game[user_game['user_id'] == user_id]['cluster'].values[0]

    cluster_users = user_game[(user_game['cluster'] == cluster_id) & (user_game['user_id'] != user_id)]

    user_games = set(user_game[user_game['user_id'] == user_id]['game_id'].values[0])

    game_freq = {}
    for games in cluster_users['game_id']:
        for game in games:
            if game not in user_games:
                game_freq[game] = game_freq.get(game, 0) + 1

    top_games = [game for game, freq in sorted(game_freq.items(), key=lambda x: x[1], reverse=True)[:5]]

    return jsonify(top_games)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)


