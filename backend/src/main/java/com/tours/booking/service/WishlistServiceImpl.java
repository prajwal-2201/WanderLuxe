package com.tours.booking.service;

import com.tours.booking.model.Wishlist;
import com.tours.booking.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistServiceImpl implements WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Override
    public Wishlist addToWishlist(Wishlist wishlist) {
        if (!isPackageInWishlist(wishlist.getUserId(), wishlist.getPackageId())) {
            return wishlistRepository.save(wishlist);
        }
        return null;
    }

    @Override
    public void removeFromWishlist(String id) {
        wishlistRepository.deleteById(id);
    }

    @Override
    public List<Wishlist> getUserWishlist(String userId) {
        return wishlistRepository.findByUserId(userId);
    }

    @Override
    public boolean isPackageInWishlist(String userId, String packageId) {
        List<Wishlist> userWishlist = getUserWishlist(userId);
        return userWishlist.stream().anyMatch(w -> w.getPackageId().equals(packageId));
    }
}
