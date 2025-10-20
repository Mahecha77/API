Esta API del gestiona los usuarios mediante las rutas GET y POST en http://localhost:3000/users.
El endpoint GET devuelve una lista de usuarios con su información básica, y el POST permite crear nuevos registros enviando datos en formato JSON. Los usuarios se almacenan temporalmente en memoria dentro del archivo data/users.js.
Para ejecutar la API:
cd users-api
npm install
npm run dev