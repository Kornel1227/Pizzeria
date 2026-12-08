Spec:
  
  BE: GeneralAPI
  FE: Angular + Bootstrap CSS
  DB: MySQL

tables:
  - users: ID, name, email, passwd, role, reg, last, status, address, phone
  - pizzas: ID, title, description, kcal, price, image, status
  - orders: ID, userID, date, shippingMode, paymentMode
  - orderItems: ID, orderID, pizzaID, amount, price

Role:
  - user: reg, login, logout, profileUpdate, passwordUpdate, pizzalist, cart, order, ordersHistory
  - admin: login, logout, profileUpdate, passwordUpdate, pizzaCRUD, usersCRUD (with role management), ordersCRUD, statistics

File upload: pizzas (1 image/pizza)

Email sending: registration, newOrder, orderStatusChange

Responsive: desktop, tablet, mobile

Theme: light / dark mode

Services:
  - api
  - auth
  - message
  - theme
