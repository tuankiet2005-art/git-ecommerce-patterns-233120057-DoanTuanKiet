import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
        // 2. If they are, process the payment using `paymentService.processPayment()`.
        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        // 4. Log the result of each step. If a step fails, log it and stop.
        const stockAvailable = this.inventoryService.checkStock(orderDetails.productIds);
        console.log(`Stock check: ${stockAvailable ? 'Available' : 'Not available'}`);
        
        if (!stockAvailable) {
            console.log("Order failed: Products not in stock");
            return;
        }

        const paymentSuccess = this.paymentService.processPayment(orderDetails.userId);
        console.log(`Payment: ${paymentSuccess ? 'Success' : 'Failed'}`);
        
        if (!paymentSuccess) {
            console.log("Order failed: Payment processing failed");
            return;
        }

        const shippingArranged = this.shippingService.arrangeShipping(orderDetails.shippingInfo);
        console.log(`Shipping: ${shippingArranged ? 'Arranged' : 'Failed'}`);
        
        if (!shippingArranged) {
            console.log("Order failed: Shipping arrangement failed");
            return;
        }
        
        console.log("Order placed successfully!");

    }
}

export { CheckoutFacade };
