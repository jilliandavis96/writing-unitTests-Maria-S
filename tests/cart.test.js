// tests/cart.test.js

const { addItem, removeItem, getTotalItems } = require('../cart.js');

describe("addItem", function() {
    
    test("should add a new item to the cart", function() {
        let cart = {};
        addItem(cart, "apple", 3);
        expect(cart["apple"]).toBe(3);
    });
    
    test("should add more of an existing item", function() {
        let cart = { "apple": 2 };
        addItem(cart, "apple", 3);
        expect(cart["apple"]).toBe(5);
    });
    
    test("should not add items with negative quantity", function() {
        let cart = {};
        addItem(cart, "apple", -5);
        expect(cart["apple"]).toBeUndefined();
    });
    
    test("should not add items with zero quantity", function() {
        let cart = {};
        addItem(cart, "apple", 0);
        expect(cart["apple"]).toBeUndefined();
    });
});

describe("removeItem", function() {
    
    test("should remove an item from the cart", function() {
        let cart = { "apple": 3, "banana": 2 };
        removeItem(cart, "apple");
        expect(cart["apple"]).toBeUndefined();
    });
    
    test("should do nothing if item is not in cart", function() {
        let cart = { "apple": 3 };
        removeItem(cart, "orange");
        expect(cart["apple"]).toBe(3);
    });
    
    test("should handle removing the last item", function() {
        let cart = { "apple": 5 };
        removeItem(cart, "apple");
        expect(getTotalItems(cart)).toBe(0);
    });
});

describe("getTotalItems", function() {
    
    test("should count all items in the cart", function() {
        let cart = { "apple": 3, "banana": 2 };
        expect(getTotalItems(cart)).toBe(5);
    });
    
    test("should return 0 for an empty cart", function() {
        let cart = {};
        expect(getTotalItems(cart)).toBe(0);
    });
    
    test("should handle large quantities", function() {
        let cart = { "apple": 1000, "banana": 2000 };
        expect(getTotalItems(cart)).toBe(3000);
    });
});