package com.tours.booking.controller;

import com.tours.booking.model.Wishlist;
import com.tours.booking.security.UserDetailsImpl;
import com.tours.booking.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "*")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<Wishlist> addToWishlist(@RequestBody Wishlist wishlist) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        wishlist.setUserId(userDetails.getId());
        Wishlist saved = wishlistService.addToWishlist(wishlist);
        if(saved != null) {
            return ResponseEntity.ok(saved);
        }
        return ResponseEntity.badRequest().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<?> removeFromWishlist(@PathVariable String id) {
        wishlistService.removeFromWishlist(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/my-wishlist")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<List<Wishlist>> getMyWishlist() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        return ResponseEntity.ok(wishlistService.getUserWishlist(userDetails.getId()));
    }
}
