package com.teju.OnlineFoodDelivery.repository;

import com.teju.OnlineFoodDelivery.entity.FoodEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FoodRepository extends JpaRepository<FoodEntity,Long> {
}
