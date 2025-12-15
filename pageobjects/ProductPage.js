class ProductPage {
  get addToCart() { return $('~addToCartButton') }
  async addProduct() { await this.addToCart.click() }
}
module.exports = new ProductPage();