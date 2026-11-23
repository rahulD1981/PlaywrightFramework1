# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TCtestdata.spec.ts >> Data Driven Test 1
- Location: tests\TCtestdata.spec.ts:21:7

# Error details

```
Error: Product "Nexus 6" not found
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - dialog [ref=e2]:
    - document [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]:
          - heading "Log in" [level=5] [ref=e6]
          - button "Close" [ref=e7] [cursor=pointer]: ×
        - generic [ref=e9]:
          - generic [ref=e10]:
            - generic [ref=e11]: "Username:"
            - textbox [ref=e12]: rahuldhoke
          - generic [ref=e13]:
            - generic [ref=e14]: "Password:"
            - textbox [ref=e15]: rahuldhoke
        - generic [ref=e17]:
          - button "Close" [ref=e18]
          - button "Log in" [active] [ref=e19]
  - text:             
  - navigation [ref=e20]:
    - link "PRODUCT STORE" [ref=e21] [cursor=pointer]:
      - /url: index.html
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "Home (current)" [ref=e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=e27]: (current)
      - listitem [ref=e28]:
        - link "Contact" [ref=e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e30]:
        - link "About us" [ref=e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e32]:
        - link "Cart" [ref=e33] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=e34]:
        - link "Log in" [ref=e35] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=e36]:
        - link "Sign up" [ref=e37] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e39]:
      - list [ref=e40]:
        - listitem [ref=e41] [cursor=pointer]
        - listitem [ref=e42] [cursor=pointer]
        - listitem [ref=e43] [cursor=pointer]
      - img "First slide" [ref=e46]
      - button "Previous" [ref=e47] [cursor=pointer]
      - button "Next" [ref=e50] [cursor=pointer]
  - generic [ref=e54]:
    - generic [ref=e56]:
      - link "CATEGORIES" [ref=e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=e60] [cursor=pointer]:
        - /url: "#"
    - generic [ref=e61]:
      - generic [ref=e62]:
        - generic [ref=e64]:
          - link [ref=e65] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=e66]:
            - heading [level=4] [ref=e67]:
              - link "Samsung galaxy s6" [ref=e68] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=e69]
            - paragraph [ref=e70]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=e72]:
          - link [ref=e73] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=e74]:
            - heading [level=4] [ref=e75]:
              - link "Nokia lumia 1520" [ref=e76] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=e77]
            - paragraph [ref=e78]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=e80]:
          - link [ref=e81] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=e82]:
            - heading [level=4] [ref=e83]:
              - link "Nexus 6" [ref=e84] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=e85]
            - paragraph [ref=e86]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=e88]:
          - link [ref=e89] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=e90]:
            - heading [level=4] [ref=e91]:
              - link "Samsung galaxy s7" [ref=e92] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=e93]
            - paragraph [ref=e94]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=e96]:
          - link [ref=e97] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=e98]:
            - heading [level=4] [ref=e99]:
              - link "Iphone 6 32gb" [ref=e100] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=e101]
            - paragraph [ref=e102]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=e104]:
          - link [ref=e105] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=e106]:
            - heading [level=4] [ref=e107]:
              - link "Sony xperia z5" [ref=e108] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=e109]
            - paragraph [ref=e110]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=e112]:
          - link [ref=e113] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=e114]:
            - heading [level=4] [ref=e115]:
              - link "HTC One M9" [ref=e116] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=e117]
            - paragraph [ref=e118]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=e120]:
          - link [ref=e121] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=e122]:
            - heading [level=4] [ref=e123]:
              - link "Sony vaio i5" [ref=e124] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=e125]
            - paragraph [ref=e126]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=e128]:
          - link [ref=e129] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=e130]:
            - heading [level=4] [ref=e131]:
              - link "Sony vaio i7" [ref=e132] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=e133]
            - paragraph [ref=e134]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=e136]:
        - listitem [ref=e137]:
          - button "Previous" [ref=e138]
        - listitem [ref=e139]:
          - button "Next" [ref=e140] [cursor=pointer]
  - generic [ref=e142]:
    - generic [ref=e145]:
      - heading "About Us" [level=4] [ref=e146]
      - paragraph [ref=e147]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e150]:
      - heading "Get in Touch" [level=4] [ref=e151]
      - paragraph [ref=e152]: "Address: 2390 El Camino Real"
      - paragraph [ref=e153]: "Phone: +440 123456"
      - paragraph [ref=e154]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e158]
  - contentinfo [ref=e160]:
    - paragraph [ref=e161]: Copyright © Product Store
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | 
  3  | export class HomePage {
  4  |   private readonly page: Page;
  5  |   private readonly productLinks: Locator;
  6  |   private readonly addToCartButton: Locator;
  7  |   private readonly cartLink: Locator;
  8  |   private readonly categoryLinks: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |     this.productLinks = page.locator('div#tbodyid div.card h4.card-title a');
  13 |     this.addToCartButton = page.locator('a:has-text("Add to cart")');
  14 |     this.cartLink = page.locator('#cartur');
  15 |     this.categoryLinks = page.locator('.list-group a');
  16 |   }
  17 | 
  18 | 
  19 | 
  20 |   async navigateToCart(){
  21 |     await this.cartLink.click()
  22 |   }
  23 |   async addProductToCart(productName: string) {
  24 |     // Click on the product to view its details
  25 |     await this.selectProductByName(productName);
  26 |     
  27 | 
  28 |     // Click the "Add to cart" button
  29 |     await this.addToCartButton.click();
  30 |   }
  31 | 
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 |   async selectProductByName(productName: string){
  38 |     const productElements = await this.productLinks.all();
  39 | 
  40 |     for (const product of productElements) {
  41 |       const name = (await product.textContent())?.trim();
  42 |       if (name === productName) {
  43 |         await product.click();
  44 |         await this.addToCartButton.waitFor({ state: 'visible' });
  45 |         return;
  46 |       }
  47 |     }
  48 | 
> 49 |     throw new Error(`Product "${productName}" not found`);
     |           ^ Error: Product "Nexus 6" not found
  50 |   }
  51 | 
  52 | 
  53 |   
  54 |   // Category filtering
  55 |   async selectCategory(categoryName: string) {
  56 |     const categories = await this.categoryLinks.all();
  57 |     
  58 |     for (const category of categories) {
  59 |       const name = await category.textContent();
  60 |       if (name?.trim().toLowerCase() === categoryName.toLowerCase()) {
  61 |         await category.click();
  62 |         await this.page.waitForLoadState('networkidle');
  63 |         return;
  64 |       }
  65 |     }
  66 |     
  67 |     throw new Error(`Category "${categoryName}" not found`);
  68 |   }
  69 | 
  70 |   // Verification methods
  71 |   async isProductVisible(productName: string) {
  72 |     const products = await this.productLinks.all();
  73 |     
  74 |     for (const product of products) {
  75 |       const name = await product.textContent();
  76 |       if (name?.trim() === productName) {
  77 |         return true;
  78 |       }
  79 |     }
  80 |     
  81 |     return false;
  82 |   }
  83 | 
  84 |   // Wait methods
  85 |   async waitForProductsToLoad() {
  86 |     await this.page.waitForSelector('div#tbodyid div.card', { state: 'visible' });
  87 |   }
  88 | 
  89 | }
  90 | 
```