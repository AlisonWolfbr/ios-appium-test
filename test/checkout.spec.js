const Login = require('../pageobjects/LoginPage');
const Browse = require('../pageobjects/BrowsePage');
const Product = require('../pageobjects/ProductPage');
const Cart = require('../pageobjects/CartPage');
const Address = require('../pageobjects/AddressPage');
const Checkout = require('../pageobjects/CheckoutPage');

describe('Checkout iOS - Loja EBAC', () => {
  it('Deve completar o fluxo de compra com sucesso', async () => {
    await Login.login('teste@ebac.com.br', '123456');
    await Browse.selectProduct();
    await Product.addProduct();
    await Cart.goToCheckout();
    await Address.addAddressIfNeeded();
    await Checkout.completeCheckout();
  });
});