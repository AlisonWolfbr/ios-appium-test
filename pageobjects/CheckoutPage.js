class CheckoutPage {
  get payBtn() { return $('~payNow') }
  get successMsg() { return $('~orderSuccess') }

  async completeCheckout() {
    await this.payBtn.click()
    await expect(this.successMsg).toBeDisplayed()
  }
}
module.exports = new CheckoutPage();