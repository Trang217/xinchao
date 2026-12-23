import { PenLine } from 'lucide-react'


function EditAddress() {
  return (
      <section
              className="checkoutSection"
              aria-labelledby="delivery-title"
            >
              <div className="checkoutSectionHeading">
                <h2 id="delivery-title">Delivery address</h2>
                <a
                  className="checkoutEditLink"
                  href="#delivery-address-fields"
                  aria-label="Edit delivery address"
                >
                  <PenLine size={14} aria-hidden="true" />
                  Edit address
                </a>
              </div>
              <div
                className="checkoutFields"
                id="delivery-address-fields"
                tabIndex={-1}
              >
                <label className="checkoutField checkoutFieldWide">
                  <span>Street</span>
                  <input
                    type="text"
                    name="street"
                    autoComplete="address-line1"
                    defaultValue="Kaiserstraße"
                  />
                </label>
                <label className="checkoutField">
                  <span>House number</span>
                  <input
                    type="text"
                    name="houseNumber"
                    autoComplete="address-line2"
                    defaultValue="24"
                  />
                </label>
                <label className="checkoutField">
                  <span>Postal code</span>
                  <input
                    type="text"
                    name="postalCode"
                    autoComplete="postal-code"
                    defaultValue="60311"
                  />
                </label>
                <label className="checkoutField checkoutFieldWide">
                  <span>City</span>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    defaultValue="Frankfurt am Main"
                  />
                </label>
              </div>
            </section>
  )
}

export default EditAddress
