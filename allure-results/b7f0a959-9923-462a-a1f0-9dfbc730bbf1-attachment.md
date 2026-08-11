# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fourDropDownTest.spec.ts >> testing dropdown
- Location: tests\fourDropDownTest.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('select#Products-orderby')

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - link [ref=f1e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=f1e7]
      - list [ref=f1e10]:
        - listitem [ref=f1e11]:
          - link "Register" [ref=f1e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=f1e13]:
          - link "Log in" [ref=f1e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=f1e15]:
          - link "Shopping cart (0)" [ref=f1e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=f1e17]: Shopping cart
            - generic [ref=f1e18]: (0)
        - listitem [ref=f1e19]:
          - link "Wishlist (0)" [ref=f1e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=f1e21]: Wishlist
            - generic [ref=f1e22]: (0)
      - generic [ref=f1e24]:
        - status [ref=f1e25]
        - textbox [ref=f1e26]: Search store
        - button "Search" [ref=f1e27] [cursor=pointer]
    - list [ref=f1e29]:
      - listitem [ref=f1e30]:
        - link "Books" [ref=f1e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=f1e32]:
        - link "Computers" [ref=f1e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=f1e34]:
        - link "Electronics" [ref=f1e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=f1e36]:
        - link "Apparel & Shoes" [ref=f1e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=f1e38]:
        - link "Digital downloads" [ref=f1e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=f1e40]:
        - link "Jewelry" [ref=f1e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=f1e42]:
        - link "Gift Cards" [ref=f1e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=f1e44]:
        - generic [ref=f1e45]:
          - strong [ref=f1e47]: Categories
          - list [ref=f1e49]:
            - listitem [ref=f1e50]:
              - link "Books" [ref=f1e51] [cursor=pointer]:
                - /url: /books
            - listitem [ref=f1e52]:
              - link "Computers" [ref=f1e53] [cursor=pointer]:
                - /url: /computers
              - list [ref=f1e54]:
                - listitem [ref=f1e55]:
                  - link "Desktops" [ref=f1e56] [cursor=pointer]:
                    - /url: /desktops
                - listitem [ref=f1e57]:
                  - link "Notebooks" [ref=f1e58] [cursor=pointer]:
                    - /url: /notebooks
                - listitem [ref=f1e59]:
                  - link "Accessories" [ref=f1e60] [cursor=pointer]:
                    - /url: /accessories
            - listitem [ref=f1e61]:
              - link "Electronics" [ref=f1e62] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=f1e63]:
              - link "Apparel & Shoes" [ref=f1e64] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=f1e65]:
              - link "Digital downloads" [ref=f1e66] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=f1e67]:
              - link "Jewelry" [ref=f1e68] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=f1e69]:
              - link "Gift Cards" [ref=f1e70] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=f1e71]:
          - strong [ref=f1e73]: Manufacturers
          - list [ref=f1e75]:
            - listitem [ref=f1e76]:
              - link "Tricentis" [ref=f1e77] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=f1e78]:
          - strong [ref=f1e80]: Newsletter
          - generic [ref=f1e82]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=f1e84]
            - button "Subscribe" [ref=f1e86] [cursor=pointer]
      - generic [ref=f1e87]:
        - list [ref=f1e89]:
          - listitem [ref=f1e90]:
            - link "Home" [ref=f1e91] [cursor=pointer]:
              - /url: /
            - text: /
          - listitem [ref=f1e92]:
            - link "Computers" [ref=f1e93] [cursor=pointer]:
              - /url: /computers
            - text: /
          - listitem [ref=f1e94]:
            - strong [ref=f1e95]: Notebooks
        - generic [ref=f1e96]:
          - heading "Notebooks" [level=1] [ref=f1e98]
          - generic [ref=f1e99]:
            - generic [ref=f1e100]:
              - generic [ref=f1e101]:
                - text: View as
                - combobox [ref=f1e102]:
                  - option "Grid" [selected]
                  - option "List"
              - generic [ref=f1e103]:
                - text: Sort by
                - combobox [ref=f1e104]:
                  - option "Position" [selected]
                  - 'option "Name: A to Z"'
                  - 'option "Name: Z to A"'
                  - 'option "Price: Low to High"'
                  - 'option "Price: High to Low"'
                  - option "Created on"
              - generic [ref=f1e105]:
                - text: Display
                - combobox [ref=f1e106]:
                  - option "4"
                  - option "8" [selected]
                  - option "12"
                - text: per page
            - generic [ref=f1e108]:
              - strong [ref=f1e110]: Filter by attributes
              - generic [ref=f1e112]:
                - list [ref=f1e113]:
                  - listitem [ref=f1e114]:
                    - strong [ref=f1e115]: CPU Type
                  - listitem [ref=f1e116]:
                    - link "Intel" [ref=f1e117] [cursor=pointer]:
                      - /url: https://demowebshop.tricentis.com/notebooks?specs=6
                - list [ref=f1e118]:
                  - listitem [ref=f1e119]:
                    - strong [ref=f1e120]: Memory
                  - listitem [ref=f1e121]:
                    - link "3 GB" [ref=f1e122] [cursor=pointer]:
                      - /url: https://demowebshop.tricentis.com/notebooks?specs=8
            - generic [ref=f1e125]:
              - link [ref=f1e127] [cursor=pointer]:
                - /url: /141-inch-laptop
                - img "Picture of 14.1-inch Laptop" [ref=f1e128]
              - generic [ref=f1e129]:
                - heading [level=2] [ref=f1e130]:
                  - link "14.1-inch Laptop" [ref=f1e131] [cursor=pointer]:
                    - /url: /141-inch-laptop
                - generic "1724 review(s)" [ref=f1e132]
                - generic [ref=f1e135]:
                  - generic [ref=f1e136]: "1590.00"
                  - button "Add to cart" [ref=f1e139] [cursor=pointer]
  - generic [ref=f1e140]:
    - generic [ref=f1e141]:
      - generic [ref=f1e142]:
        - heading "Information" [level=3] [ref=f1e143]
        - list [ref=f1e144]:
          - listitem [ref=f1e145]:
            - link "Sitemap" [ref=f1e146] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=f1e147]:
            - link "Shipping & Returns" [ref=f1e148] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=f1e149]:
            - link "Privacy Notice" [ref=f1e150] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=f1e151]:
            - link "Conditions of Use" [ref=f1e152] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=f1e153]:
            - link "About us" [ref=f1e154] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=f1e155]:
            - link "Contact us" [ref=f1e156] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=f1e157]:
        - heading "Customer service" [level=3] [ref=f1e158]
        - list [ref=f1e159]:
          - listitem [ref=f1e160]:
            - link "Search" [ref=f1e161] [cursor=pointer]:
              - /url: /search
          - listitem [ref=f1e162]:
            - link "News" [ref=f1e163] [cursor=pointer]:
              - /url: /news
          - listitem [ref=f1e164]:
            - link "Blog" [ref=f1e165] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=f1e166]:
            - link "Recently viewed products" [ref=f1e167] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=f1e168]:
            - link "Compare products list" [ref=f1e169] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=f1e170]:
            - link "New products" [ref=f1e171] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=f1e172]:
        - heading "My account" [level=3] [ref=f1e173]
        - list [ref=f1e174]:
          - listitem [ref=f1e175]:
            - link "My account" [ref=f1e176] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=f1e177]:
            - link "Orders" [ref=f1e178] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=f1e179]:
            - link "Addresses" [ref=f1e180] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=f1e181]:
            - link "Shopping cart" [ref=f1e182] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=f1e183]:
            - link "Wishlist" [ref=f1e184] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=f1e185]:
        - heading "Follow us" [level=3] [ref=f1e186]
        - list [ref=f1e187]:
          - listitem [ref=f1e188]:
            - link "Facebook" [ref=f1e189] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=f1e190]:
            - link "Twitter" [ref=f1e191] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=f1e192]:
            - link "RSS" [ref=f1e193] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=f1e194]:
            - link "YouTube" [ref=f1e195] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=f1e196]:
            - link "Google+" [ref=f1e197] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=f1e198]:
      - text: Powered by
      - link "nopCommerce" [ref=f1e199] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=f1e200]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | 
  3  | test('testing dropdown', async ({page})=>{
  4  |     await page.goto('https://demowebshop.tricentis.com/');
  5  | 
  6  |     await page.hover('text=Computers');
  7  |     await page.click('text = Notebooks');
  8  | 
  9  |     await page.waitForTimeout(2000);
  10 | 
  11 |     // await page.locator('select#products-orderby').selectOption('Price: High to Low');
  12 | 
> 13 |     await page.locator('select#Products-orderby').selectOption('https://demowebshop.tricentis.com/notebooks?orderby=15');
     |                                                   ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  14 |     await page.waitForTimeout(2000);
  15 | })
```