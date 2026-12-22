/**
 * Fresh Cane Juicery — Latest In-Store Menu & Pricing
 * Updated from official Fresh Cane Juicery menu boards.
 *
 * To use local images later, place them in assets/images/ and update the `image` paths below.
 */

window.FCJ_MENU = {
  store: {
    name: "Fresh Cane Juicery",
    tagline: "Fresh. Healthy. Delicious.",
    orderUrl: "https://order.online/store/fresh-cane-juicery-overland-park-26104204",
    email: "sugarcanejuicery@gmail.com",
    address: "11265 West 95th Street, Overland Park, KS 66214"
  },
  categories: [
    {
      id: "fresh-cane-juices",
      name: "Fresh Cane Juices",
      note: "No added sugars. Pressed fresh to order.",
      sizes: [
        { label: "16 oz", price: "$6.99" },
        { label: "24 oz", price: "$8.99" }
      ],
      icon: "🎋",
      items: [
        {
          name: "Classic Cane",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed sugar cane juice.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/abf5db8b-0da0-4783-bd40-3ab36664b587-retina-large.jpg"
        },
        {
          name: "Cane 'N' Beet",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with beetroot juice.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/eec10d79-1012-4502-85a4-8288bb04ea3f-retina-large.jpg"
        },
        {
          name: "Cane 'N' Pine",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with pineapple juice.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/photosV2/ca703854-907b-4221-b57b-672ccf7aeaa4-retina-large.jpg"
        },
        {
          name: "Cane 'N' Ginger Lime",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with ginger and lime.",
          popular: true,
          featured: false,
          image: null
        },
        {
          name: "Cane 'N' Lime",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with lime.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Cane 'N' Ginger",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with ginger.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Cane 'N' Orange",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed cane juice with orange juice.",
          popular: false,
          featured: false,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/photosV2/a4ed6af6-da52-45e9-890e-51d0bd945407-retina-large.jpg"
        }
      ]
    },
    {
      id: "fresh-fruit-juices",
      name: "Fresh Fruit Juices",
      note: "No added sugars. Natural ingredients, a healthier you.",
      sizes: [
        { label: "16 oz", price: "$6.99" },
        { label: "24 oz", price: "$8.99" }
      ],
      icon: "🍊",
      items: [
        {
          name: "BeetIt",
          price: "$6.99 / $8.99",
          description: "Beetroot, pineapple, orange, ginger.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/a2642642-bca2-47d3-aaac-af8a8967697e-retina-large.jpg"
        },
        {
          name: "Energizer",
          price: "$6.99 / $8.99",
          description: "Orange, carrot, ginger, and lime juice.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=228,format=auto,quality=50/media/ugc/97b6124b-7936-4ad4-b52d-11dffc66d531.jpeg"
        },
        {
          name: "Sunshine Fusion",
          price: "$6.99 / $8.99",
          description: "Apple, pineapple, orange, carrot.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/35729deb-2333-43e9-8ea1-06e82da702da-retina-large.jpg"
        },
        {
          name: "The ABC",
          price: "$6.99 / $8.99",
          description: "Apple, beetroot, and carrot juice.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Glow Up",
          price: "$6.99 / $8.99",
          description: "Beetroot, carrot, and ginger juice with optional add-ins.",
          popular: false,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/ugc/2c1739ee-ed27-4fd4-ab11-b6386f245857.jpeg"
        },
        {
          name: "Tangy Twist",
          price: "$6.99 / $8.99",
          description: "Apple, pineapple, orange.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Vitamin Wellness",
          price: "$6.99 / $8.99",
          description: "Apple, orange, carrot.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Apple Juice",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed apple juice.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Pineapple Juice",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed pineapple juice.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Orange Juice",
          price: "$6.99 / $8.99",
          description: "Freshly squeezed orange juice.",
          popular: false,
          featured: false,
          image: null
        }
      ]
    },
    {
      id: "smoothies",
      name: "Smoothies",
      note: "Fresh ingredients, great vibes.",
      sizes: [
        { label: "Regular", price: "$7.99" },
        { label: "Kids", price: "$5.99" }
      ],
      icon: "🥤",
      items: [
        {
          name: "Tropical Paradise",
          price: "$7.99 / $5.99",
          description: "Pineapple, mango, banana, orange.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Summer Sunshine",
          price: "$7.99 / $5.99",
          description: "Strawberry, pineapple, mango, orange.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/a09b4ea1-75dd-455a-b969-3ac509f23894-retina-large.jpg"
        },
        {
          name: "Mango Delight",
          price: "$7.99 / $5.99",
          description: "Mango, pineapple.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Strawberry Pineapple",
          price: "$7.99 / $5.99",
          description: "Strawberry, pineapple, white chocolate.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Strawberry Banana",
          price: "$7.99 / $5.99",
          description: "Strawberry, banana, white chocolate.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/82e62504-5cbe-4008-81f1-34f3583d1143-retina-large.jpg"
        },
        {
          name: "PB Chocolate",
          price: "$7.99 / $5.99",
          description: "Peanut butter, banana, chocolate.",
          popular: true,
          featured: true,
          image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=70/media/photosV2/27401837-c6af-4258-8037-ee0cecbcde48-retina-large.jpg"
        },
        {
          name: "Piña Colada",
          price: "$7.99 / $5.99",
          description: "Pineapple, coconut milk.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Tropical Carrot",
          price: "$7.99 / $5.99",
          description: "Carrot, pineapple, mango, banana.",
          popular: false,
          featured: false,
          image: null
        }
      ]
    },
    {
      id: "meal-replacement",
      name: "Meal Replacement",
      note: "Healthy fuel for your day.",
      sizes: [
        { label: "24 oz", price: "$9.69" }
      ],
      icon: "💪",
      items: [
        {
          name: "Banana Oat Meal",
          price: "$9.69",
          description: "24 oz protein-packed banana and oats meal replacement blend.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Berry - Protein",
          price: "$9.69",
          description: "24 oz mixed berry protein meal replacement shake.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Chocolate Coconut Bliss",
          price: "$9.69",
          description: "24 oz rich chocolate and coconut meal replacement blend.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Tropical Protein",
          price: "$9.69",
          description: "24 oz tropical fruit and protein meal replacement shake.",
          popular: false,
          featured: false,
          image: null
        },
        {
          name: "Vanilla Carrot Delight",
          price: "$9.69",
          description: "24 oz creamy vanilla and fresh carrot meal replacement blend.",
          popular: false,
          featured: false,
          image: null
        }
      ]
    },
    {
      id: "gelato",
      name: "Gelato",
      layout: "flavors",
      note: "Creamy artisan gelato & refreshing sorbetto scooped fresh.",
      sizes: [
        { label: "Small", price: "$4.69" },
        { label: "Medium", price: "$5.69" },
        { label: "Large", price: "$6.89" }
      ],
      icon: "🍨",
      items: [
        { name: "Mango Sorbetto", color: "#facc15", description: "Bright, refreshing tropical mango sorbetto." },
        { name: "Blue Monster", color: "#38bdf8", description: "Fun, creamy cookie-inspired blue gelato." },
        { name: "Birthday Cake", color: "#f472b6", description: "Sweet cake batter gelato with festive notes." },
        { name: "Raspberry Cheese Cake", color: "#f43f5e", description: "Velvety cheesecake gelato swirled with raspberry." },
        { name: "Chocolate Cookie Crunch", color: "#5c3317", description: "Rich chocolate gelato with crunchy cookie pieces." },
        { name: "Vanilla Bean", color: "#f5ebd6", description: "Classic aromatic vanilla bean gelato." },
        { name: "Vanilla Tahiti", color: "#fde047", description: "Floral, silky Tahitian vanilla gelato." },
        { name: "Caramel Seasalt", color: "#d97736", description: "Sweet golden caramel balanced with sea salt." },
        { name: "Strawberry", color: "#fb7185", description: "Fresh, fruity strawberry gelato." },
        { name: "Mint Chocolate", color: "#34d399", description: "Cool mint gelato folded with chocolate." },
        { name: "Tiramisu", color: "#d4b483", description: "Italian espresso-kissed mascarpone gelato." },
        { name: "Caramel Cookie Crunch", color: "#b47330", description: "Caramel gelato loaded with cookie crunch." },
        { name: "Pistachio", color: "#65a30d", description: "Smooth roasted pistachio gelato." },
        { name: "Reeses and Cream", color: "#f97316", description: "Creamy peanut butter & chocolate cup gelato." }
      ]
    }
  ]
};
