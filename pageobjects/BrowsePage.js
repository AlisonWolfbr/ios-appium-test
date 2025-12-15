class BrowsePage {
  get browseTab() { return $('~Browse') }
  get firstProduct() { return $('(//XCUIElementTypeCell)[1]') }

  async selectProduct() {
    await this.browseTab.click()
    await this.firstProduct.click()
  }
}
module.exports = new BrowsePage();