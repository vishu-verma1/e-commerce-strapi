import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksBanner extends Struct.ComponentSchema {
  collectionName: 'components_blocks_banners';
  info: {
    description: '';
    displayName: 'Hero Section ';
  };
  attributes: {
    bgImage: Schema.Attribute.Media<'images'>;
    content: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'elements.link', false>;
    heading: Schema.Attribute.String;
    next: Schema.Attribute.Media<'images'>;
    Prev: Schema.Attribute.Media<'images'>;
    product: Schema.Attribute.Media<'images'>;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    description: '';
    displayName: 'Link';
  };
  attributes: {
    cta: Schema.Attribute.String;
    href: Schema.Attribute.String;
    isExternal: Schema.Attribute.Boolean;
  };
}

export interface ElementsLogo extends Struct.ComponentSchema {
  collectionName: 'components_elements_logos';
  info: {
    description: '';
    displayName: 'logo';
  };
  attributes: {
    headline: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images'>;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    description: '';
    displayName: 'footer';
  };
  attributes: {
    Content: Schema.Attribute.Text;
    copy: Schema.Attribute.String;
    headline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface GlobalHeader extends Struct.ComponentSchema {
  collectionName: 'components_global_header_s';
  info: {
    description: '';
    displayName: 'header';
  };
  attributes: {
    logo: Schema.Attribute.Component<'elements.logo', false>;
    navigation: Schema.Attribute.Component<'elements.link', true>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.banner': BlocksBanner;
      'elements.link': ElementsLink;
      'elements.logo': ElementsLogo;
      'global.footer': GlobalFooter;
      'global.header': GlobalHeader;
    }
  }
}
