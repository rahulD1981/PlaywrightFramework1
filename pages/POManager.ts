import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { HomePage } from "./HomePage";
import { CartPage } from "./CartPage";
import { TestDataReader } from "../Utils/TestDataReader"; 


export class POManager {
  private readonly page: Page;
  readonly loginPage: LoginPage;
  readonly homePage: HomePage;
  readonly cartPage: CartPage;
  readonly testDataReader : TestDataReader

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.homePage = new HomePage(page);
    this.cartPage = new CartPage(page);
    this.testDataReader  = new TestDataReader();
  }


  getLoginPage(){
    return this.loginPage
  }


  getHomePage(){
    return this.homePage

  }

  getCartPage(){
    return this.cartPage
  }

   getTestDataReader(){
    return this.testDataReader
  }
}
