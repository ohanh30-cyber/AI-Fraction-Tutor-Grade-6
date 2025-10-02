
import { AvatarType, Problem } from './types';

export const AVATAR_OPTIONS: { type: AvatarType; url: string }[] = [
  { type: AvatarType.Cat, url: 'https://img.icons8.com/officel/80/cat.png' },
  { type: AvatarType.Dog, url: 'https://img.icons8.com/officel/80/dog.png' },
  { type: AvatarType.Robot, url: 'https://img.icons8.com/officel/80/robot.png' },
  { type: AvatarType.Dino, url: 'https://img.icons8.com/officel/80/dinosaur.png' },
];

export const PROBLEMS: Problem[] = [
    {
        id: 1,
        question: "Di sebuah kelas, 2/5 siswanya adalah laki-laki. Berapa persen siswa perempuan di kelas itu?",
        steps: [
            { prompt: "Pertama, cari dulu pecahan yang mewakili siswa perempuan. Jika total siswa adalah 1 (atau 5/5), berapa pecahan untuk siswa perempuan?", expectedAnswer: "3/5" },
            { prompt: "Bagus! Sekarang, ubah pecahan 3/5 menjadi persen. Ingat, persen artinya 'per seratus'. Angka 5 perlu dikali berapa agar menjadi 100?", expectedAnswer: "20" },
            { prompt: "Tepat! Karena penyebut dikali 20, pembilang juga harus dikali 20. Berapa 3 dikali 20?", expectedAnswer: "60" },
            { prompt: "Sempurna! Jadi 3/5 sama dengan 60/100. Berapa persen itu?", expectedAnswer: "60%" }
        ]
    },
    {
        id: 2,
        question: "Ibu membeli 2 1/2 liter jus jeruk. Jika setiap gelas membutuhkan 1/4 liter jus, berapa banyak gelas yang bisa diisi penuh?",
        steps: [
            { prompt: "Langkah pertama adalah mengubah pecahan campuran 2 1/2 menjadi pecahan biasa. Berapa hasilnya?", expectedAnswer: "5/2" },
            { prompt: "Benar! Sekarang kita perlu membagi total jus (5/2 liter) dengan jus per gelas (1/4 liter). Ingat, membagi pecahan sama dengan mengalikan dengan kebalikannya. Apa kebalikan dari 1/4?", expectedAnswer: "4/1" },
            { prompt: "Tepat sekali! Sekarang kalikan 5/2 dengan 4/1. Berapa hasilnya?", expectedAnswer: "20/2" },
            { prompt: "Kerja bagus! 20/2 bisa disederhanakan. Berapa 20 dibagi 2?", expectedAnswer: "10" }
        ]
    },
    {
        id: 3,
        question: "Sebuah resep kue memerlukan 3/4 cangkir gula. Rina ingin membuat 2 1/2 kali dari resep tersebut. Berapa cangkir gula yang dibutuhkan Rina?",
        steps: [
            { prompt: "Pertama, ubah 2 1/2 menjadi pecahan biasa.", expectedAnswer: "5/2" },
            { prompt: "Bagus! Sekarang kita kalikan kebutuhan gula (3/4) dengan pengali resep (5/2). Kalikan pembilang dengan pembilang (3 x 5). Berapa hasilnya?", expectedAnswer: "15" },
            { prompt: "Benar. Sekarang kalikan penyebut dengan penyebut (4 x 2). Berapa hasilnya?", expectedAnswer: "8" },
            { prompt: "Hasilnya adalah 15/8. Bisakah kamu mengubahnya menjadi pecahan campuran?", expectedAnswer: "1 7/8" }
        ]
    },
    {
        id: 4,
        question: "Harga sebuah baju adalah Rp 120.000. Baju itu mendapat diskon sebesar 25%. Berapa rupiah besar diskonnya?",
        steps: [
            { prompt: "Pertama, ubah persentase diskon 25% menjadi pecahan. Apa bentuk pecahan paling sederhana dari 25%?", expectedAnswer: "1/4" },
            { prompt: "Betul. Sekarang kita cari 1/4 dari Rp 120.000. Berapa 120.000 dibagi 4?", expectedAnswer: "30000" },
            { prompt: "Jadi, berapa besar diskon yang didapat dalam rupiah?", expectedAnswer: "Rp 30.000" }
        ]
    },
    {
        id: 5,
        question: "Pak Budi memiliki tanah seluas 600 m². Sepertiga (1/3) bagiannya ditanami jagung, dan 2/5 bagiannya ditanami singkong. Berapa luas tanah yang belum ditanami?",
        steps: [
            { prompt: "Cari dulu luas tanah untuk jagung. Berapa 1/3 dari 600 m²?", expectedAnswer: "200" },
            { prompt: "Bagus. Sekarang cari luas tanah untuk singkong. Berapa 2/5 dari 600 m²? (600 dibagi 5, lalu dikali 2)", expectedAnswer: "240" },
            { prompt: "Berapa total luas tanah yang sudah ditanami (jagung + singkong)?", expectedAnswer: "440" },
            { prompt: "Jadi, berapa sisa luas tanah yang belum ditanami? (600 - 440)", expectedAnswer: "160" }
        ]
    },
    {
        id: 6,
        question: "Ubahlah pecahan 3/8 menjadi bentuk desimal.",
        steps: [
            { prompt: "Untuk mengubah pecahan menjadi desimal, kita bagi pembilang dengan penyebut. Berapakah 3 dibagi 8?", expectedAnswer: "0.375" }
        ]
    },
    {
        id: 7,
        question: "Andi berlari sejauh 2,5 km, sedangkan Budi berlari sejauh 2 3/4 km. Siapakah yang berlari lebih jauh?",
        steps: [
            { prompt: "Untuk membandingkan, kita harus membuat keduanya dalam bentuk yang sama. Ubah 2 3/4 menjadi bentuk desimal. Berapa desimal dari 3/4?", expectedAnswer: "0.75" },
            { prompt: "Benar! Jadi, 2 3/4 km sama dengan berapa km dalam desimal?", expectedAnswer: "2.75" },
            { prompt: "Sekarang bandingkan 2,5 km (Andi) dan 2,75 km (Budi). Mana yang lebih besar?", expectedAnswer: "2.75" },
            { prompt: "Jadi, siapa yang berlari lebih jauh?", expectedAnswer: "Budi" }
        ]
    },
    {
        id: 8,
        question: "Perbandingan kelereng Ali dan Budi adalah 3:5. Jika jumlah kelereng mereka berdua adalah 40, berapa banyak kelereng Budi?",
        steps: [
            { prompt: "Pertama, jumlahkan angka perbandingannya. Berapa 3 + 5?", expectedAnswer: "8" },
            { prompt: "Bagus. Pecahan untuk kelereng Budi adalah 5 dari total 8 bagian, atau 5/8. Sekarang, hitung 5/8 dari 40.", expectedAnswer: "25" },
            { prompt: "Jadi, berapa jumlah kelereng yang dimiliki Budi?", expectedAnswer: "25" }
        ]
    },
    {
        id: 9,
        question: "Urutkan pecahan berikut dari yang terkecil hingga terbesar: 3/5, 5/8, 1/2.",
        steps: [
            { prompt: "Untuk mengurutkan, paling mudah adalah mengubah semuanya menjadi desimal. Berapa bentuk desimal dari 3/5?", expectedAnswer: "0.6" },
            { prompt: "Bagus. Berapa bentuk desimal dari 5/8?", expectedAnswer: "0.625" },
            { prompt: "Benar. Berapa bentuk desimal dari 1/2?", expectedAnswer: "0.5" },
            { prompt: "Sekarang urutkan desimal 0.6, 0.625, dan 0.5 dari yang terkecil. Pecahan mana yang paling kecil?", expectedAnswer: "1/2" },
            { prompt: "Tepat! Mana urutan selanjutnya?", expectedAnswer: "3/5" },
            { prompt: "Sempurna! Jadi urutan lengkapnya adalah?", expectedAnswer: "1/2, 3/5, 5/8" }
        ]
    },
    {
        id: 10,
        question: "Hitunglah: 1/2 + 3/4 x 2/3. Ingat aturan urutan operasi (dahulukan perkalian)!",
        steps: [
            { prompt: "Kerjakan perkaliannya dulu: 3/4 x 2/3. Berapa hasilnya?", expectedAnswer: "6/12" },
            { prompt: "6/12 bisa disederhanakan. Berapa bentuk paling sederhananya?", expectedAnswer: "1/2" },
            { prompt: "Bagus! Sekarang kita tinggal menjumlahkan: 1/2 + 1/2. Berapa hasilnya?", expectedAnswer: "1" }
        ]
    }
];

export const MOTIVATIONAL_QUOTES_CORRECT = [
    "Kerja bagus! Kamu hebat!",
    "Luar biasa! Kamu memahaminya dengan cepat!",
    "Tepat sekali! Teruskan ya!",
    "Kamu pintar sekali!",
    "Jawaban yang sangat bagus!",
];

export const MOTIVATIONAL_QUOTES_INCORRECT = [
    "Hampir benar! Coba kita lihat lagi yuk.",
    "Tidak apa-apa, kesalahan adalah bagian dari belajar. Coba lagi!",
    "Sudah dekat! Mungkin ada langkah kecil yang terlewat?",
    "Jangan menyerah! Kamu pasti bisa.",
    "Ide yang bagus, tapi coba pikirkan dari sisi lain.",
];
