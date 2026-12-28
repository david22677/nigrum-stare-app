export type Product = {
 id: string;
 name: string;
 price: number;
 type: string;
 description: string;
 image: number;
};

export const products: Product[] = [
 { id:'ns01', name:'SIGNATURE T-SHIRT', price:140, type:'T-SHIRT', description:'A considered everyday essential, built around a clean silhouette and a confident finish.', image:require('../../assets/products/ns01-signature-tshirt.jpg') },
 { id:'ns02', name:'CLASSIC HOODIE', price:220, type:'HOODIE', description:'A refined streetwear layer designed for comfort, structure and everyday presence.', image:require('../../assets/products/ns02-classic-hoodie.jpg') },
 { id:'ns03', name:'SWEATSHIRT & SHORTS SET', price:195, type:'SET', description:'A coordinated two-piece look with a relaxed feel and a clean, effortless profile.', image:require('../../assets/products/ns03-sweatshirt-shorts-set.jpg') },
 { id:'ns04', name:'HEAVYWEIGHT HOODIE', price:235, type:'HOODIE', description:'A substantial hoodie with a strong shape and a minimal, elevated finish.', image:require('../../assets/products/ns04-heavyweight-hoodie.jpg') },
 { id:'ns05', name:'ITALIAN PANTS', price:160, type:'PANTS', description:'A tailored-inspired streetwear staple with a clean line and versatile styling.', image:require('../../assets/products/ns05-italian-pants.jpg') },
 { id:'ns06', name:'ESSENTIAL SHIRT', price:125, type:'SHIRT', description:'A versatile wardrobe essential made for understated, confident styling.', image:require('../../assets/products/ns06-essential-shirt.jpg') },
 { id:'ns07', name:'MODERN KAFTAN', price:180, type:'KAFTAN', description:'A modern take on a timeless silhouette, balancing ease with a distinctive presence.', image:require('../../assets/products/ns07-modern-kaftan.jpg') },
 { id:'ns08', name:'TRUCKER CAP', price:70, type:'ACCESSORY', description:'A finishing piece designed to bring a sharp edge to everyday looks.', image:require('../../assets/products/ns08-trucker-cap.jpg') },
];
