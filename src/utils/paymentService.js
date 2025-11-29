
module.exports = {
    async processPayment({ amount, method, customerId }) {
      await new Promise((res) => setTimeout(res, 100));
      const success = amount > 0;
      return {
        success,
        transactionId: 'TXN-' + Date.now(),
        message: success ? 'Payment processed' : 'Payment failed',
      };
    },
  };
  