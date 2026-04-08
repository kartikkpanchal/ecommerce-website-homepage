window.StudentSmartMarket = {
  categories: [
    { id: "books", name: "Books", description: "Semester textbooks, competitive exam books, and second-hand academic reads.", icon: "📘" },
    { id: "notes", name: "Notes", description: "Handwritten notes, practical records, and concise revision packs.", icon: "📝" },
    { id: "gadgets", name: "Gadgets", description: "Study lamps, headphones, tablets, and desk-friendly tech.", icon: "💻" },
    { id: "hostel", name: "Hostel Items", description: "Storage boxes, bedding, bottles, organizers, and room essentials.", icon: "🛏️" }
  ],
  products: [
    {
      id: "p1",
      name: "Data Structures Handbook",
      category: "books",
      price: 449,
      oldPrice: 599,
      rating: 4.8,
      badge: "Budget Pick",
      promo: "20% OFF",
      tag: "deal",
      highlight: "Top Rated",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
      description: "A concise and affordable handbook covering arrays, trees, graphs, and algorithms for MCA and engineering students.",
      features: ["Best for Students", "Exam-friendly summaries", "Campus bestseller"],
      reviews: [
        { name: "Riya S.", rating: 5, text: "Compact, useful, and way cheaper than the bookstore version." },
        { name: "Arjun P.", rating: 4, text: "The examples are easy to revise before internals." }
      ]
    },
    {
      id: "p2",
      name: "Operating Systems Notes Bundle",
      category: "notes",
      price: 299,
      oldPrice: 399,
      rating: 4.7,
      badge: "Best for Students",
      promo: "20% OFF",
      tag: "recommended",
      highlight: "Top Rated",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
      description: "Printed summary notes with diagrams and solved university questions for quick revision.",
      features: ["Budget Pick", "Revision-ready", "Lab viva support"],
      reviews: [
        { name: "Megha R.", rating: 5, text: "Saved me so much time before semester exams." },
        { name: "Karan V.", rating: 4, text: "Great notes for last-week revision and viva prep." }
      ]
    },
    {
      id: "p3",
      name: "Rechargeable Study Lamp",
      category: "gadgets",
      price: 899,
      oldPrice: 1099,
      rating: 4.6,
      badge: "Budget Pick",
      promo: "18% OFF",
      tag: "deal",
      highlight: "Best Seller",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      description: "Portable LED lamp with three brightness levels, ideal for late-night hostel study sessions.",
      features: ["Hostel favorite", "USB charging", "Best for Students"],
      reviews: [
        { name: "Nikhil T.", rating: 5, text: "Battery backup is solid and the light is perfect for my desk." },
        { name: "Pooja A.", rating: 4, text: "Looks premium and fits small study tables well." }
      ]
    },
    {
      id: "p4",
      name: "Noise-Lite Headphones",
      category: "gadgets",
      price: 999,
      oldPrice: 1299,
      rating: 4.5,
      badge: "Best for Students",
      promo: "23% OFF",
      tag: "recommended",
      highlight: "Top Rated",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      description: "Comfortable wireless headphones for recorded lectures, focus music, and online classes.",
      features: ["Top Rated", "All-day comfort", "Great for lectures"],
      reviews: [
        { name: "Aditi K.", rating: 5, text: "Really good for library sessions and class recordings." },
        { name: "Vivek M.", rating: 4, text: "Balanced sound and good value for the price." }
      ]
    },
    {
      id: "p5",
      name: "Hostel Storage Organizer",
      category: "hostel",
      price: 399,
      oldPrice: 499,
      rating: 4.4,
      badge: "Budget Pick",
      promo: "20% OFF",
      tag: "deal",
      highlight: "Popular",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      description: "Foldable organizer for books, toiletries, cables, and small room essentials.",
      features: ["Under ₹500", "Hostel essential", "Space saver"],
      reviews: [
        { name: "Sneha J.", rating: 4, text: "Keeps my room much cleaner and feels sturdy enough." },
        { name: "Rahul D.", rating: 5, text: "Great budget product for hostel storage." }
      ]
    },
    {
      id: "p6",
      name: "Engineering Graphics Kit",
      category: "books",
      price: 549,
      oldPrice: 699,
      rating: 4.3,
      badge: "Best for Students",
      promo: "21% OFF",
      tag: "recommended",
      highlight: "Starter Kit",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
      description: "Affordable drawing set with sheets, tools, and guidebook for first-year practicals.",
      features: ["Semester ready", "Practical support", "Starter friendly"],
      reviews: [
        { name: "Dhruv L.", rating: 4, text: "A good all-in-one kit without spending too much." },
        { name: "Priya N.", rating: 4, text: "Useful for lab submissions and graphics classes." }
      ]
    },
    {
      id: "p7",
      name: "Quick Revision Flashcards",
      category: "notes",
      price: 199,
      oldPrice: 249,
      rating: 4.9,
      badge: "Budget Pick",
      promo: "20% OFF",
      tag: "recommended",
      highlight: "Top Rated",
      image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=80",
      description: "Printed flashcards for formulas, definitions, and key points across core MCA subjects.",
      features: ["Best for Students", "Pocket-friendly", "Exam booster"],
      reviews: [
        { name: "Farhan E.", rating: 5, text: "Probably the most useful low-cost thing I bought this semester." },
        { name: "Ishita B.", rating: 5, text: "Perfect for bus rides and short revision breaks." }
      ]
    },
    {
      id: "p8",
      name: "Insulated Campus Bottle",
      category: "hostel",
      price: 349,
      oldPrice: 449,
      rating: 4.6,
      badge: "Best for Students",
      promo: "22% OFF",
      tag: "deal",
      highlight: "Popular",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
      description: "Leakproof steel bottle designed for classes, gym, and hostel routines.",
      features: ["Daily essential", "Smart carry loop", "Budget Pick"],
      reviews: [
        { name: "Harsh G.", rating: 4, text: "Good build quality and very practical for daily use." },
        { name: "Sana F.", rating: 5, text: "Lightweight, clean design, and worth the price." }
      ]
    }
  ],
  testimonials: [
    { name: "Ananya, MCA Final Year", title: "Saved money on semester essentials", text: "Student Smart Market feels like a real student startup. I found notes, a lamp, and a bottle in one place without overspending." },
    { name: "Rohit, Hostel Resident", title: "Hostel shopping became easier", text: "The budget picks and smart recommendations make it easy to buy practical products quickly." },
    { name: "Meera, CS Student", title: "Looks polished and useful", text: "The design feels modern, the product cards are clean, and the demo checkout is perfect for a project showcase." }
  ]
};
