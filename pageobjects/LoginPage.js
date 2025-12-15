class LoginPage {
  get email() { return $('~emailInput') }
  get password() { return $('~passwordInput') }
  get loginBtn() { return $('~loginButton') }

  async login(user, pass) {
    await this.email.setValue(user)
    await this.password.setValue(pass)
    await this.loginBtn.click()
  }
}
module.exports = new LoginPage();