export type Product = {
 id: string;
 name: string;
 price: number;
 type: string;
 description: string;
 image: number;
};

export const products: Product[] = [
 { id:'ns01', name:'SIGNATURE T-SHIRT', price:272500600, type:'T-SHIRT', description:'A carefully considered essential, defined by its silhouette, material and precise finish.', image:require('../../assets/products/ns01-signature-tshirt.jpg') },
 { id:'ns02', name:'CLASSIC HOODIE', price:307400, type:'HOODIE', description:'A thoughtfully developed layer, balancing considered structure, comfort and a precise finish.', image:require('../../assets/products/ns02-classic-hoodie.jpg') },
 { id:'ns03', name:'SWEATSHIRT & SHORTS SET', price:272500, type:'SET', description:'A coordinated two-piece composition, refined in proportion, comfort and finish.', image:require('../../assets/products/ns03-sweatshirt-shorts-set.jpg') },
 { id:'ns04', name:'HEAVYWEIGHT HOODIE', price:328400, type:'HOODIE', description:'A substantial form, carefully developed through proportion, material and construction.', image:require('../../assets/products/ns04-heavyweight-hoodie.jpg') },
 { id:'ns05', name:'ITALIAN PANTS', price:223600, type:'PANTS', description:'A considered trouser silhouette, refined through proportion, drape and construction.', image:require('../../assets/products/ns05-italian-pants.jpg') },
 { id:'ns06', name:'ESSENTIAL SHIRT', price:174700, type:'SHIRT', description:'A versatile form shaped by thoughtful design and careful attention to detail.', image:require('../../assets/products/ns06-essential-shirt.jpg') },
 { id:'ns07', name:'MODERN KAFTAN', price:251500, type:'KAFTAN', description:'A modern interpretation of a timeless silhouette, shaped with intention and precision.', image:require('../../assets/products/ns07-modern-kaftan.jpg') },
 { id:'ns08', name:'TRUCKER CAP', price:97800, type:'ACCESSORY', description:'A considered finishing piece, designed with the same attention to detail as every collection piece.', image:require('../../assets/products/ns08-trucker-cap.jpg') },
];
