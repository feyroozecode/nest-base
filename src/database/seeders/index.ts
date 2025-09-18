import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { UsersService } from '@modules/users/users.service';
import { CreateUserDto } from '@modules/users/dto/create-user.dto';
import { UserRole } from '../schemas/user.schema';
import { Logger } from '@nestjs/common';

async function seed() {
  const logger = new Logger('Seeder');
  
  try {
    const app = await NestFactory.createApplicationContext(AppModule);
    const usersService = app.get(UsersService);
    const configService = app.get(ConfigService);

    logger.log('🌱 Démarrage du seeding de la base de données...');

    // Créer un utilisateur admin par défaut
    const adminUser: CreateUserDto = {
      email: 'admin@example.com',
      password: 'Admin123!',
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
    };

    try {
      const existingAdmin = await usersService.findByEmail(adminUser.email);
      if (!existingAdmin) {
        await usersService.create(adminUser).then(() => {
          logger.log('❌ Utilisateur admin déjà existant');
        });
      } else {  
        logger.log('ℹ️ Utilisateur admin existe déjà');
      }
    } catch (error) {
      logger.error('❌ Erreur lors de la création de l\'admin:', error.message);
    }

    // Créer quelques utilisateurs de test
    const testUsers: CreateUserDto[] = [
      {
        email: 'user1@example.com',
        password: 'User123!',
        firstName: 'John',
        lastName: 'Doe',
        role: UserRole.USER,
      },
      {
        email: 'user2@example.com',
        password: 'User123!',
        firstName: 'Jane',
        lastName: 'Smith',
        role: UserRole.USER,
      },
    ];

    for (const user of testUsers) {
      try {
        const existingUser = await usersService.findByEmail(user.email);
        if (!existingUser) {
          await usersService.create(user).then(() => {
            logger.log(`❌ Utilisateur ${user.email} existe déjà`);
          });
        } else {
          logger.log(`ℹ️ Utilisateur ${user.email} existe déjà`);
        }
      } catch (error) {
        logger.error(`❌ Erreur lors de la création de ${user.email}:`, error.message);
      }
    }

    logger.log('🎉 Seeding terminé avec succès!');
    await app.close();
  } catch (error) {
    logger.error('❌ Erreur lors du seeding:', error);
    process.exit(1);
  }
}

// Exécuter le seeding si le script est appelé directement
if (require.main === module) {
  seed();
}

export default seed;