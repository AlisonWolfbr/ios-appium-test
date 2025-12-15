class CartPage {
  get checkoutBtn() { return $('~checkoutButton') }
  async goToCheckout() { await this.checkoutBtn.click() }
}
module.exports = new CartPage();