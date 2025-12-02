package com.teju.OnlineFoodDelivery.entity;

import com.teju.OnlineFoodDelivery.converter.MapToJsonConvertor;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name="carts")
@Entity
public class CartEntity {

    @Id
    private String id;

    private String userId;

    @Convert(converter = MapToJsonConvertor.class)
    private Map<String, Integer> items = new HashMap<>();

    public CartEntity(String userId, Map<String, Integer> items) {
        this.userId = userId;
        this.items = items;
    }
}
