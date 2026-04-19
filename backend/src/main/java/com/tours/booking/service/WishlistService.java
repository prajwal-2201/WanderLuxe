package com.tours.booking.service;

import com.tours.booking.model.Wishlist;
import java.util.List;

public interface WishlistService {
    Wishlist addToWishlist(Wishlist wishlist);
    void removeFromWishlist(String id);
    List<Wishlist> getUserWishlist(String userId);
    boolean isPackageInWishlist(String userId, String packageId);
}
