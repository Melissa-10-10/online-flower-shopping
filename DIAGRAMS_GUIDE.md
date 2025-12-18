# How to Create the Required Diagrams

## 1. Activity Diagram (Customer Order Flow)

### Tool Options:
- **Draw.io** (https://app.diagrams.net/) - Free, online
- **Lucidchart** - Free tier available
- **Microsoft Visio** - If you have access
- **PowerPoint Shapes** - Built-in shapes work fine

### Steps to Create:

1. **Start Node**: [Customer Opens App]
2. **Activity**: Browse Flowers
3. **Decision**: Cart Empty?
   - Yes → Show "Browse Flowers" button
   - No → Show checkout form
4. **Activity**: Add Items to Cart
5. **Activity**: View Cart
6. **Activity**: Click "Proceed to Checkout"
7. **Activity**: Fill Delivery Details
   - Enter Name
   - Enter Phone
   - Enter Address
   - Select Delivery Date
8. **Activity**: Enter MoMo Payment (0791352816)
9. **Activity**: Click "Place Order"
10. **Activity**: Validate Order
11. **Activity**: Save Order to Database
12. **Activity**: Show Success Message
13. **Activity**: Redirect to Home Page
14. **End Node**: [Order Complete]

### Visual Example Structure:
```
[Start] → [Browse] → [Add to Cart] → [Checkout] → [Fill Form] 
→ [Place Order] → [Validate] → [Save] → [Success] → [End]
```

---

## 2. Data Flow Diagram (DFD Level 1)

### Components Needed:

**External Entities:**
- Customer
- Mobile Money System (MoMo)

**Processes:**
- 1.0: Process Order Request
- 2.0: Validate Order Data
- 3.0: Process Payment
- 4.0: Save Order

**Data Stores:**
- D1: Orders Database
- D2: Product Catalog

**Data Flows:**
- Order Request (Customer → Process Order)
- Order Details (Process Order → Validate)
- Validated Order (Validate → Save)
- Payment Info (Customer → Process Payment)
- Order Confirmation (Save → Customer)

### How to Draw:

1. Draw **rectangles** for External Entities (Customer, MoMo)
2. Draw **circles** for Processes (numbered 1.0, 2.0, etc.)
3. Draw **open rectangles** for Data Stores (D1, D2)
4. Connect with **arrows** showing data flow direction
5. Label each arrow with data name

### Example Structure:
```
Customer → [1.0 Process Order] → [2.0 Validate] → [4.0 Save] → [D1 Orders]
                ↓                      ↓
            [3.0 Payment]          [D2 Catalog]
                ↓
            [MoMo System]
```

---

## 3. Sequence Diagram (Place Order)

### Actors:
- Customer (User)
- Frontend (React UI)
- Backend API (Express)
- Order Service
- Repository
- Database

### Messages/Interactions:

1. **Customer** → **Frontend**: Click "Place Order" button
2. **Frontend** → **Backend API**: POST /api/orders (with order data)
3. **Backend API** → **Order Service**: createOrder(orderData)
4. **Order Service** → **Repository**: save(order)
5. **Repository** → **Database**: INSERT order
6. **Database** → **Repository**: Return order ID
7. **Repository** → **Order Service**: Return saved order
8. **Order Service** → **Backend API**: Return order object
9. **Backend API** → **Frontend**: HTTP 201 Response (order data)
10. **Frontend** → **Customer**: Show success message

### How to Draw:

1. Draw **lifelines** (vertical lines) for each actor
2. Draw **activation boxes** (thin rectangles) on lifelines during active periods
3. Draw **horizontal arrows** between lifelines for messages
4. Use **solid arrows** for synchronous calls
5. Use **dashed arrows** for responses
6. Add **labels** on arrows (method names, data)

### Example Structure:
```
Customer    Frontend    API        Service     Repository  Database
   |            |         |           |            |          |
   |--Click---->|         |           |            |          |
   |            |--POST-->|           |            |          |
   |            |         |--create-->|           |          |
   |            |         |           |--save----->|          |
   |            |         |           |            |--INSERT->|
   |            |         |           |            |<--ID-----|
   |            |         |           |<--order---|          |
   |            |         |<--order---|           |          |
   |            |<--201---|           |           |          |
   |<--Success--|         |           |           |          |
```

---

## Quick Tools for Creating Diagrams

### Free Online Tools:
1. **Draw.io** (https://app.diagrams.net/)
   - Free, no signup needed
   - Templates for Activity, DFD, Sequence diagrams
   - Export as PNG/PDF

2. **Lucidchart** (https://www.lucidchart.com/)
   - Free tier available
   - Professional templates
   - Collaboration features

3. **Creately** (https://creately.com/)
   - Free tier
   - Pre-made templates

### PowerPoint Method:
- Use **Insert → Shapes** to draw
- Use **SmartArt** for flowcharts
- Use **Text Boxes** for labels
- Group elements together

---

## What to Include in Each Diagram

### Activity Diagram:
- ✅ Start and End nodes
- ✅ Activities (rounded rectangles)
- ✅ Decisions (diamonds)
- ✅ Flow arrows
- ✅ Swimlanes (optional, for different actors)

### Data Flow Diagram:
- ✅ External entities (rectangles)
- ✅ Processes (circles with numbers)
- ✅ Data stores (open rectangles with D#)
- ✅ Data flows (labeled arrows)
- ✅ Context: Level 0 (overview) and Level 1 (detailed)

### Sequence Diagram:
- ✅ Actors/Objects (lifelines)
- ✅ Messages (horizontal arrows with labels)
- ✅ Activation boxes (when object is active)
- ✅ Return messages (dashed arrows)
- ✅ Time flows downward

---

## Tips for Presentation

1. **Keep diagrams simple**: Don't overcrowd with details
2. **Use consistent colors**: Same color for same type of element
3. **Add legends**: Explain symbols if needed
4. **Make text readable**: Use clear, large fonts
5. **Export high quality**: Use PNG or PDF for clear printing
6. **Practice explaining**: Be ready to walk through each diagram

---

## Example Text for Slides

### For Activity Diagram Slide:
"This activity diagram shows the complete customer journey from opening the application to completing an order. The customer first browses available flowers, adds items to their cart, proceeds to checkout where they fill in delivery details and MoMo payment information, and finally places the order which triggers validation and storage processes."

### For DFD Slide:
"This Data Flow Diagram illustrates how data moves through our system. Customer orders flow from the frontend through the API gateway to the order processing service, which validates the data and saves it to the database. Payment information is processed separately through the Mobile Money system."

### For Sequence Diagram Slide:
"This sequence diagram details the step-by-step interaction between system components when a customer places an order. The frontend sends a POST request to the API, which delegates to the order service. The service uses the repository pattern to save the order to the database, and the response flows back through the layers to confirm the order to the customer."

---

Good luck creating your diagrams! 📊


