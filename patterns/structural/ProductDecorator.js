// Base Decorator
class ProductDecorator {
    constructor(product) {
        this.product = product;
    }

    getPrice() {
        return this.product.getPrice();
    }

    getDescription() {
        return this.product.getDescription();
    }
}

// Concrete Decorator for Gift Wrapping
class GiftWrapDecorator extends ProductDecorator {
    constructor(product) {
        super(product);
    }

    getPrice() {
        // TODO: Return the product's original price + a $5 gift wrap fee.
        const basePrice = typeof this.product.getPrice === 'function' 
            ? this.product.getPrice() 
            : this.product.price;
        return basePrice + 5;
    }

    getDescription() {
        // TODO: Return the product's original description + ", gift wrapped".
        const baseDesc = typeof this.product.getDescription === 'function'
            ? this.product.getDescription()
            : this.product.title || this.product.name;
        return baseDesc + ", gift wrapped";
    }
}

// Concrete Decorator for Extended Warranty
class ExtendedWarrantyDecorator extends ProductDecorator {
    constructor(product) {
        super(product);
    }

    getPrice() {
        // TODO: Return the product's original price + a $20 warranty fee.
        const basePrice = typeof this.product.getPrice === 'function' 
            ? this.product.getPrice() 
            : this.product.price;
        return basePrice + 20;
    }

    getDescription() {
        // TODO: Return the product's original description + ", with extended warranty".
        const baseDesc = typeof this.product.getDescription === 'function'
            ? this.product.getDescription()
            : this.product.title || this.product.name;
        return baseDesc + ", with extended warranty";
    }
}

// We need a base Product class with the same interface to decorate it
class BaseProduct {
    constructor(name, price) {
        this._name = name;
        this._price = price;
    }
    getPrice() {
        return this._price;
    }
    getDescription() {
        return this._name;
    }
}

export { ProductDecorator, GiftWrapDecorator, ExtendedWarrantyDecorator, BaseProduct };
