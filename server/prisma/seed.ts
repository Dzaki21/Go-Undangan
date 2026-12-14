import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Memulai database seeding...');

  // 1. Buat default ADMIN
  const adminEmail = 'admin@goundangan.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('AdminPassword123!', salt);

    const admin = await prisma.user.create({
      data: {
        name: 'Super Administrator',
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log(`Default admin dibuat: ${admin.email} (Role: ${admin.role})`);
  } else {
    // Pastikan rolenya ADMIN jika sudah ada
    if (existingAdmin.role !== 'ADMIN') {
      await prisma.user.update({
        where: { id: existingAdmin.id },
        data: { role: 'ADMIN' },
      });
      console.log(`✅ Role akun ${adminEmail} diperbarui menjadi ADMIN`);
    } else {
      console.log(`ℹ️ Akun admin (${adminEmail}) sudah ada.`);
    }
  }

  // 2. Seeding 3 Template Catalog
  const templates = [
    {
      templateKey: 'minimalist',
      name: 'Minimalist Warm',
      description: 'Dominan putih dan krem hangat dengan tipografi serif klasik yang lapang, elegan, dan estetik.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'floral',
      name: 'Soft Floral Sage',
      description: 'Nuansa botanical sage green dan ornamen floral dedaunan lembut yang asri dan romantis.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'dark-luxury',
      name: 'Dark Luxury & Gold',
      description: 'Latar belakang hitam & charcoal malam dengan kilau emas mewah (*gold accent*) berkelas istimewa.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'royal-vintage',
      name: 'Royal Vintage Burgundy',
      description: 'Nuansa tirai beludru maroon burgundy, chandelier mewah, dan ornamen vintage klasik ala kerajaan.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'batik-modern',
      name: 'Batik Modern',
      description: 'Inspirasi motif batik Indonesia yang dimodernkan dengan palet warna earthy dan aksent kulti emas.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'tropical-garden',
      name: 'Tropical Garden',
      description: 'Nuansa hijau tropis dan biru laut yang menyegarkan, dengan ornamen alami yang dinamika.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'art-deco',
      name: 'Art Deco Glamour',
      description: 'Gaya art deco klasik dengan geometri menghasilkan kesan mewah dan Sophisticated.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'pastel-lavender',
      name: 'Pastel Lavender',
      description: 'Nuansa ungu lavender lembut dan lilac yang manis, romantis, dan menenangkan.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'rustic-wood',
      name: 'Rustic Wood',
      description: 'Nuansa kayu hangat, terracotta, dan krem alami bergaya rustic outdoor yang intim.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'ocean-breeze',
      name: 'Ocean Breeze',
      description: 'Nuansa biru laut dan pasir putih yang segar, elegan, dan penuh ketenangan.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'cherry-blossom',
      name: 'Cherry Blossom',
      description: 'Nuansa merah muda sakura lembut dan putih salju yang manis dan romantis.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      templateKey: 'emerald-royal',
      name: 'Emerald Royal',
      description: 'Nuansa hijau zamrud dalam berpadu kilau emas klasik yang megah dan berkelas.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
  ];

  for (const t of templates) {
    await prisma.templateCatalog.upsert({
      where: { templateKey: t.templateKey },
      update: {
        name: t.name,
        description: t.description,
        thumbnailUrl: t.thumbnailUrl,
        isActive: t.isActive,
      },
      create: t,
    });
    console.log(`✅ Template catalog siap: ${t.name} (${t.templateKey})`);
  }
  const songCount = await prisma.presetSong.count();
  if (songCount === 0) {
    const initialSongs = [
      {
        title: 'Acoustic Wedding Harmony',
        artist: 'Wedding Studio',
        audioUrl: '/audio/wedding-song.mp3',
        isActive: true,
      },
      {
        title: 'Romantic Piano Ballad',
        artist: 'Wedding Studio',
        audioUrl: 'https://raw.githubusercontent.com/rafaelreis-hotmart/Audio-Sample-files/master/sample.mp3',
        isActive: true,
      },
      {
        title: 'Dreamy Ambient Love',
        artist: 'Wedding Studio',
        audioUrl: '/audio/wedding-song.mp3',
        isActive: true,
      },
    ];

    for (const song of initialSongs) {
      await prisma.presetSong.create({ data: song });
    }
    console.log(` Berhasil menambahkan ${initialSongs.length} preset songs awal.`);
  }

  console.log(' Seeding selesai dengan sukses!');
}

main()
  .catch((e) => {
    console.error(' Terjadi error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
