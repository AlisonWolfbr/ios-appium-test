class AddressPage {
  get addAddressBtn() { return $('~addAddress') }
  get street() { return $('~street') }
  get city() { return $('~city') }
  get zip() { return $('~zip') }
  get saveBtn() { return $('~saveAddress') }

  async addAddressIfNeeded() {
    if (await this.addAddressBtn.isDisplayed()) {
      await this.addAddressBtn.click()
      await this.street.setValue('Rua EBAC')
      await this.city.setValue('São Paulo')
      await this.zip.setValue('01010-000')
      await this.saveBtn.click()
    }
  }
}
module.exports = new AddressPage();