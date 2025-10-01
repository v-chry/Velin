// products.js
const all_product = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    category: "Men",
    image: "https://dummyimage.com/300x400/000/fff&text=White+T-Shirt",
    new_price: 499,
    old_price: 799
  },
  {
    id: 2,
    name: "Denim Jacket",
    category: "Men",
    image: "https://dummyimage.com/300x400/444/fff&text=Denim+Jacket",
    new_price: 1799,
    old_price: 2299
  },
  {
    id: 3,
    name: "Black Hoodie",
    category: "Men",
    image: "https://dummyimage.com/300x400/111/fff&text=Black+Hoodie",
    new_price: 1299,
    old_price: 1699
  },
  {
    id: 4,
    name: "Slim Fit Jeans",
    category: "Men",
    image: "https://dummyimage.com/300x400/333/fff&text=Slim+Jeans",
    new_price: 1499,
    old_price: 1999
  },
  {
    id: 5,
    name: "Checked Casual Shirt",
    category: "Men",
    image: "https://dummyimage.com/300x400/666/fff&text=Checked+Shirt",
    new_price: 899,
    old_price: 1299
  },
  {
    id: 6,
    name: "Graphic Tee",
    category: "Men",
    image: "https://dummyimage.com/300x400/777/fff&text=Graphic+Tee",
    new_price: 699,
    old_price: 999
  },
  {
    id: 7,
    name: "Formal Blazer",
    category: "Men",
    image: "https://dummyimage.com/300x400/555/fff&text=Blazer",
    new_price: 2499,
    old_price: 3499
  },
  {
    id: 8,
    name: "Sports Joggers",
    category: "Men",
    image: "https://dummyimage.com/300x400/222/fff&text=Joggers",
    new_price: 999,
    old_price: 1499
  },
  {
    id: 9,
    name: "Sleeveless Tank Top",
    category: "Men",
    image: "https://dummyimage.com/300x400/999/fff&text=Tank+Top",
    new_price: 399,
    old_price: 699
  },
  {
    id: 10,
    name: "Polo T-Shirt",
    category: "Men",
    image: "https://dummyimage.com/300x400/888/fff&text=Polo+Tee",
    new_price: 799,
    old_price: 1199
  },
  {
    id: 11,
    name: "Red Crop Top",
    category: "Women",
    image: "https://dummyimage.com/300x400/f00/fff&text=Crop+Top",
    new_price: 499,
    old_price: 899
  },
  {
    id: 12,
    name: "Blue Maxi Dress",
    category: "Women",
    image: "https://dummyimage.com/300x400/00f/fff&text=Maxi+Dress",
    new_price: 1799,
    old_price: 2299
  },
  {
    id: 13,
    name: "Black Leggings",
    category: "Women",
    image: "https://dummyimage.com/300x400/000/fff&text=Leggings",
    new_price: 699,
    old_price: 999
  },
  {
    id: 14,
    name: "Floral Skirt",
    category: "Women",
    image: "https://dummyimage.com/300x400/f5a/fff&text=Floral+Skirt",
    new_price: 899,
    old_price: 1299
  },
  {
    id: 15,
    name: "Casual Kurti",
    category: "Women",
    image: "https://dummyimage.com/300x400/f9c/fff&text=Kurti",
    new_price: 799,
    old_price: 1199
  },
  {
    id: 16,
    name: "Denim Shorts",
    category: "Women",
    image: "https://dummyimage.com/300x400/36f/fff&text=Shorts",
    new_price: 699,
    old_price: 1099
  },
  {
    id: 17,
    name: "Party Gown",
    category: "Women",
    image: "https://dummyimage.com/300x400/c39/fff&text=Party+Gown",
    new_price: 2499,
    old_price: 3499
  },
  {
    id: 18,
    name: "Woolen Sweater",
    category: "Women",
    image: "https://dummyimage.com/300x400/963/fff&text=Sweater",
    new_price: 1299,
    old_price: 1799
  },
  {
    id: 19,
    name: "Printed Saree",
    category: "Women",
    image: "https://dummyimage.com/300x400/ff9/fff&text=Saree",
    new_price: 1499,
    old_price: 2199
  },
  {
    id: 20,
    name: "Hooded Jacket",
    category: "Women",
    image: "https://dummyimage.com/300x400/aaa/fff&text=Jacket",
    new_price: 1799,
    old_price: 2499
  },
  {
    id: 21,
    name: "Kids Printed T-Shirt",
    category: "Kids",
    image: "https://dummyimage.com/300x400/fc0/fff&text=Kids+Tee",
    new_price: 399,
    old_price: 699
  },
  {
    id: 22,
    name: "Kids Denim Dungaree",
    category: "Kids",
    image: "https://dummyimage.com/300x400/0cf/fff&text=Dungaree",
    new_price: 999,
    old_price: 1499
  },
  {
    id: 23,
    name: "Kids Hoodie",
    category: "Kids",
    image: "https://dummyimage.com/300x400/09f/fff&text=Kids+Hoodie",
    new_price: 799,
    old_price: 1199
  },
  {
    id: 24,
    name: "Kids Frock",
    category: "Kids",
    image: "https://dummyimage.com/300x400/f6c/fff&text=Kids+Frock",
    new_price: 699,
    old_price: 999
  },
  {
    id: 25,
    name: "Kids Shorts Set",
    category: "Kids",
    image: "https://dummyimage.com/300x400/6cf/fff&text=Shorts+Set",
    new_price: 499,
    old_price: 899
  },
  {
    id: 26,
    name: "Kids Night Suit",
    category: "Kids",
    image: "https://dummyimage.com/300x400/cfc/fff&text=Night+Suit",
    new_price: 899,
    old_price: 1299
  },
  {
    id: 27,
    name: "Kids Winter Jacket",
    category: "Kids",
    image: "https://dummyimage.com/300x400/555/fff&text=Winter+Jacket",
    new_price: 1299,
    old_price: 1799
  },
  {
    id: 28,
    name: "Kids Track Pants",
    category: "Kids",
    image: "https://dummyimage.com/300x400/0f0/fff&text=Track+Pants",
    new_price: 699,
    old_price: 999
  },
  {
    id: 29,
    name: "Kids Ethnic Kurta",
    category: "Kids",
    image: "https://dummyimage.com/300x400/f0f/fff&text=Kurta",
    new_price: 999,
    old_price: 1399
  },
  {
    id: 30,
    name: "Kids Raincoat",
    category: "Kids",
    image: "https://dummyimage.com/300x400/0ff/fff&text=Raincoat",
    new_price: 599,
    old_price: 999
  },
  {
    id: 31,
    name: "Marvel Avengers T-Shirt",
    category: "Marvel",
    image: "https://dummyimage.com/300x400/222/fff&text=Avengers+Tee",
    new_price: 899,
    old_price: 1299
  },
  {
    id: 32,
    name: "Iron Man Hoodie",
    category: "Marvel",
    image: "https://dummyimage.com/300x400/c00/fff&text=Iron+Man+Hoodie",
    new_price: 1499,
    old_price: 1999
  },
  {
    id: 33,
    name: "Spider-Man Joggers",
    category: "Marvel",
    image: "https://dummyimage.com/300x400/00c/fff&text=Spider+Joggers",
    new_price: 1299,
    old_price: 1799
  },
  {
    id: 34,
    name: "Thor Hammer Tee",
    category: "Marvel",
    image: "https://dummyimage.com/300x400/444/fff&text=Thor+Tee",
    new_price: 999,
    old_price: 1399
  },
  {
    id: 35,
    name: "Black Panther Jacket",
    category: "Marvel",
    image: "https://dummyimage.com/300x400/111/fff&text=Panther+Jacket",
    new_price: 1999,
    old_price: 2599
  }
];

export default all_product;
