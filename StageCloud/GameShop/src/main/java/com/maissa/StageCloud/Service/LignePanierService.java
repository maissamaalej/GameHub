package com.maissa.StageCloud.Service;


import com.maissa.StageCloud.dto.LignePanierDTO;

import java.util.List;

public interface LignePanierService {
    List<LignePanierDTO> getLignesPanierDTOByUserId(Integer userId);

    void deleteLignePanierById(Integer id);

    LignePanierDTO updateQuantity(Integer id, Integer newQuantity);
}
