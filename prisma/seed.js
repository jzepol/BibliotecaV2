// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt'); // 1. Importamos bcrypt

const prisma = new PrismaClient();

async function main() {
  const passwordPlana = 'test123';
  
  // 2. Hasheamos la contraseña de forma asíncrona
  const saltRounds = 10;
  const passwordHasheada = await bcrypt.hash(passwordPlana, saltRounds);

  // 3. Creamos o actualizamos el usuario usando la contraseña encriptada
  const usuarioTest = await prisma.usuario.upsert({
    where: { email: 'admin@biblioteca.com' },
    update: {},
    create: {
      email: 'admin@biblioteca.com',
      password: passwordHasheada, // <-- Guardamos el hash, no el texto plano
      rol: 'admin'
    },
  });

  console.log('🌱 Usuario de prueba creado con éxito:', usuarioTest.email);
  console.log('🔒 Contraseña en texto plano para tus pruebas:', passwordPlana);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });