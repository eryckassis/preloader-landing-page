// Arquivos CSS globais
declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}

// Arquivos CSS Modules
declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}

// SCSS (se usar no futuro)
declare module "*.scss" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export default classes;
}

// PostCSS
declare module "*.pcss" {
  const content: { [className: string]: string };
  export default content;
}
