<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

# TESLO API

1. Clonar proyecto
2. `NPM install`
3. Clonar el `.env.template` y renombrarlo a `.env`
4. Cambiar las variables de entorno
5. Levatar la base de datos
   `docker compose up -d`
6. Ejecutar SEED

```
 http://localhost:3000/api/seed
```

7. Levantar en modo de desarrollo: `npm run start:dev`
