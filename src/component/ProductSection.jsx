import Button from "./component/common/Button";
import { Accordion } from "@chakra-ui/react";

function ProductSection() {
  return (
    <section className="product-section">
      <div className="product-section-container">
        <h2 className="product-featured-heading">Featured Products</h2>

        <div className="product-card-list">
          <div className="product-card">
            <img
              src="https://placehold.co/300x300"
              alt="Premium Bluetooth Headphones"
            />
            <h3>Premium Bluetooth Headphones</h3>
            <p className="product-price">2,400 Baht</p>

            <Accordion.Root collapsible>
              <Accordion.Item value="headphones">
                <Accordion.ItemTrigger>
                  ดูรายละเอียดสินค้า
                  <Accordion.ItemIndicator />
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Accordion.ItemBody>
                    หูฟังบลูทูธสำหรับฟังเพลงและใช้งานทั่วไป
                  </Accordion.ItemBody>
                </Accordion.ItemContent>
              </Accordion.Item>
            </Accordion.Root>

            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button"
            />
          </div>

          <div className="product-card">
            <img
              src="https://placehold.co/300x300"
              alt="Classic Leather Watch"
            />
            <h3>Classic Leather Watch</h3>
            <p className="product-price">4,000 Baht</p>

            <Accordion.Root collapsible>
              <Accordion.Item value="watch">
                <Accordion.ItemTrigger>
                  ดูรายละเอียดสินค้า
                  <Accordion.ItemIndicator />
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Accordion.ItemBody>
                    นาฬิกาสายหนังดีไซน์คลาสสิก
                  </Accordion.ItemBody>
                </Accordion.ItemContent>
              </Accordion.Item>
            </Accordion.Root>

            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button"
            />
          </div>

          <div className="product-card">
            <img
              src="https://placehold.co/300x300"
              alt="Organic Green Tea"
            />
            <h3>Organic Green Tea</h3>
            <p className="product-price">79.99 Baht</p>

            <Accordion.Root collapsible>
              <Accordion.Item value="green-tea">
                <Accordion.ItemTrigger>
                  ดูรายละเอียดสินค้า
                  <Accordion.ItemIndicator />
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  <Accordion.ItemBody>
                    ชาเขียวออร์แกนิกสำหรับชงดื่ม
                  </Accordion.ItemBody>
                </Accordion.ItemContent>
              </Accordion.Item>
            </Accordion.Root>

            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductSection;