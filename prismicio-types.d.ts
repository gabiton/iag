import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

/**
 * Content for Autor documents
 */
interface AutorDocumentData {
	/**
	 * Nombre field in *Autor*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Foto field in *Autor*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.foto
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	foto: prismic.ImageField<never>;
	
	/**
	 * Instagram field in *Autor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.instagram
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	instagram: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * LinkedIn field in *Autor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.linkedin
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	linkedin: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * X field in *Autor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.x
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	x: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Facebook field in *Autor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.facebook
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	facebook: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * YouTube field in *Autor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.youtube
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	youtube: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Posición field in *Autor*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: autor.posicion
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	posicion: prismic.KeyTextField;
}

/**
 * Autor document from Prismic
 *
 * - **API ID**: `autor`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AutorDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AutorDocumentData>, "autor", Lang>;

/**
 * Content for Áreas documents
 */
interface CategoriaDocumentData {
	/**
	 * Nombre field in *Áreas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Color field in *Áreas*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria.color
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"Celeste" | "Azul" | "Violeta" | "Magenta" | "Naranja" | "Amarillo" | "Verde">;
	
	/**
	 * Icono field in *Áreas*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria.icon
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Texto corto field in *Áreas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria.short_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	short_text: prismic.KeyTextField;
	
	/**
	 * Nombre Tag field in *Áreas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria.tag_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag_name: prismic.KeyTextField;
}

/**
 * Áreas document from Prismic
 *
 * - **API ID**: `categoria`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CategoriaDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CategoriaDocumentData>, "categoria", Lang>;

/**
 * Content for Categorías de publicación documents
 */
interface CategoriaPublicacionDocumentData {
	/**
	 * Nombre field in *Categorías de publicación*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: categoria_publicacion.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Categorías de publicación document from Prismic
 *
 * - **API ID**: `categoria_publicacion`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CategoriaPublicacionDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CategoriaPublicacionDocumentData>, "categoria_publicacion", Lang>;

/**
 * Content for Eventos documents
 */
interface EventosDocumentData {
	/**
	 * Título field in *Eventos*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Tag field in *Eventos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.tag
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Fecha field in *Eventos*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Hora field in *Eventos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 18:00 hs
	 * - **API ID Path**: eventos.time
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	time: prismic.KeyTextField;
	
	/**
	 * Dirección field in *Eventos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.address
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	address: prismic.KeyTextField;
	
	/**
	 * Link field in *Eventos*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Eventos document from Prismic
 *
 * - **API ID**: `eventos`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type EventosDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<EventosDocumentData>, "eventos", Lang>;

/**
 * Item in *Footer → Columnas del menú*
 */
export interface FooterDocumentDataMenuItem {
	/**
	 * Título field in *Footer → Columnas del menú*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.menu[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Enlaces field in *Footer → Columnas del menú*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.menu[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Item in *Footer → Redes*
 */
export interface FooterDocumentDataSocialLinksItem {
	/**
	 * Red field in *Footer → Redes*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.social_links[].network
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	network: prismic.SelectField<"Instagram" | "LinkedIn" | "X" | "Facebook" | "YouTube">;
	
	/**
	 * Enlace field in *Footer → Redes*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.social_links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Footer documents
 */
interface FooterDocumentData {
	/**
	 * Columnas del menú field in *Footer*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.menu[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	menu: prismic.GroupField<Simplify<FooterDocumentDataMenuItem>>;
	
	/**
	 * Botón de contacto field in *Footer*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.contact_button
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	contact_button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Redes field in *Footer*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.social_links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_links: prismic.GroupField<Simplify<FooterDocumentDataSocialLinksItem>>;
	
	/**
	 * Copyright field in *Footer*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.copyright
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	copyright: prismic.KeyTextField;
	
	/**
	 * Enlaces legales field in *Footer*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer.legal_links
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	legal_links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Footer document from Prismic
 *
 * - **API ID**: `footer`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FooterDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<FooterDocumentData>, "footer", Lang>;

type HomepageDocumentDataSlicesSlice = HomeHeroSlice | UltimasNoticiasSlice | AreasSlice | NovedadesSlice | EnDatosSlice | EnLosMediosSlice | EventosSlice

/**
 * Content for Homepage documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *Homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Homepage document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

/**
 * Content for Medios documents
 */
interface MediosDocumentData {
	/**
	 * Foto field in *Medios*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: medios.photo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	photo: prismic.ImageField<never>;
	
	/**
	 * Medio field in *Medios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: medios.medio
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	medio: prismic.KeyTextField;
	
	/**
	 * Fecha field in *Medios*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: medios.date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Título field in *Medios*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: medios.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * URL field in *Medios*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: medios.url
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Medios document from Prismic
 *
 * - **API ID**: `medios`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MediosDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<MediosDocumentData>, "medios", Lang>;

/**
 * Item in *Menú → Ítems del menú*
 */
export interface MenuDocumentDataItemsItem {
	/**
	 * Etiqueta field in *Menú → Ítems del menú*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Enlace principal (opcional) field in *Menú → Ítems del menú*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Subenlaces (opcional) field in *Menú → Ítems del menú*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.items[].children
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	children: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Content for Menú documents
 */
interface MenuDocumentData {
	/**
	 * Ítems del menú field in *Menú*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.items[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<MenuDocumentDataItemsItem>>;
}

/**
 * Menú document from Prismic
 *
 * - **API ID**: `menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MenuDocumentData>, "menu", Lang>;

type NovedadesDocumentDataSlicesSlice = never

/**
 * Item in *Publicaciones → Áreas*
 */
export interface NovedadesDocumentDataCategoriesItem {
	/**
	 * Área field in *Publicaciones → Áreas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.categories[].category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"fields":["name","tag_name","color","icon"],"id":"categoria"}]>;
}

/**
 * Item in *Publicaciones → Autores*
 */
export interface NovedadesDocumentDataAuthorsItem {
	/**
	 * Autor field in *Publicaciones → Autores*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.authors[].author
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: ContentRelationshipFieldWithData<[{"fields":["name","foto","instagram","linkedin","x","facebook","youtube"],"id":"autor"}]>;
}

/**
 * Item in *Publicaciones → Galería*
 */
export interface NovedadesDocumentDataGalleryItem {
	/**
	 * Imagen field in *Publicaciones → Galería*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.gallery[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Item in *Publicaciones → Descargas*
 */
export interface NovedadesDocumentDataDownloadsItem {
	/**
	 * Título field in *Publicaciones → Descargas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.downloads[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Archivo field in *Publicaciones → Descargas*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.downloads[].file
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	file: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Item in *Publicaciones → Relacionadas*
 */
export interface NovedadesDocumentDataRelatedItem {
	/**
	 * Publicación field in *Publicaciones → Relacionadas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.related[].novedad
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	novedad: ContentRelationshipFieldWithData<[{"fields":["title",{"fields":["image"],"id":"gallery"},"meta_image"],"id":"novedades"}]>;
}

/**
 * Content for Publicaciones documents
 */
interface NovedadesDocumentData {
	/**
	 * Slice Zone field in *Publicaciones*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<NovedadesDocumentDataSlicesSlice>;
	
	/**
	 * Título field in *Publicaciones*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto corto field in *Publicaciones*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.short_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	short_text: prismic.KeyTextField;
	
	/**
	 * Fecha field in *Publicaciones*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Categoría de publicación field in *Publicaciones*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.publication_category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	publication_category: ContentRelationshipFieldWithData<[{"fields":["name"],"id":"categoria_publicacion"}]>;
	
	/**
	 * Áreas field in *Publicaciones*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.categories[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	categories: prismic.GroupField<Simplify<NovedadesDocumentDataCategoriesItem>>;
	
	/**
	 * Autores field in *Publicaciones*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.authors[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	authors: prismic.GroupField<Simplify<NovedadesDocumentDataAuthorsItem>>;
	
	/**
	 * Galería field in *Publicaciones*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.gallery[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	gallery: prismic.GroupField<Simplify<NovedadesDocumentDataGalleryItem>>;
	
	/**
	 * Texto intro field in *Publicaciones*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Texto cuerpo field in *Publicaciones*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Descargas field in *Publicaciones*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.downloads[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	downloads: prismic.GroupField<Simplify<NovedadesDocumentDataDownloadsItem>>;
	
	/**
	 * Relacionadas field in *Publicaciones*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.related[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	related: prismic.GroupField<Simplify<NovedadesDocumentDataRelatedItem>>;/**
	 * Meta Title field in *Publicaciones*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: novedades.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Publicaciones*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: novedades.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Publicaciones*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Publicaciones document from Prismic
 *
 * - **API ID**: `novedades`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NovedadesDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NovedadesDocumentData>, "novedades", Lang>;

type PaginaDocumentDataSlicesSlice = PageHeroSlice | MisionSlice | ValoresSlice | QueHacemosSlice | MetodologiaSlice | EquipoSlice | PublicacionesSlice

/**
 * Content for Página documents
 */
interface PaginaDocumentData {
	/**
	 * Slice Zone field in *Página*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pagina.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PaginaDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Página*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: pagina.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Página*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: pagina.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Página*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pagina.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Página document from Prismic
 *
 * - **API ID**: `pagina`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PaginaDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PaginaDocumentData>, "pagina", Lang>;

/**
 * Content for Equipo documents
 */
interface TeamDocumentData {
	/**
	 * Nombre field in *Equipo*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Posición field in *Equipo*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.position
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	position: prismic.KeyTextField;
	
	/**
	 * Foto field in *Equipo*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.photo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	photo: prismic.ImageField<never>;
	
	/**
	 * Biografía field in *Equipo*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.bio
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	bio: prismic.RichTextField;
	
	/**
	 * Email field in *Equipo*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.email
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
}

/**
 * Equipo document from Prismic
 *
 * - **API ID**: `team`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TeamDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TeamDocumentData>, "team", Lang>;

export type AllDocumentTypes = AutorDocument | CategoriaDocument | CategoriaPublicacionDocument | EventosDocument | FooterDocument | HomepageDocument | MediosDocument | MenuDocument | NovedadesDocument | PaginaDocument | TeamDocument;

/**
 * Item in *Areas → Default → Primary → Áreas*
 */
export interface AreasSliceDefaultPrimaryAreasItem {
	/**
	 * Área field in *Areas → Default → Primary → Áreas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: areas.default.primary.areas[].area
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	area: ContentRelationshipFieldWithData<[{"fields":["name","tag_name","short_text","icon","color"],"id":"categoria"}]>;
}

/**
 * Primary content in *Areas → Default → Primary*
 */
export interface AreasSliceDefaultPrimary {
	/**
	 * Título field in *Areas → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: areas.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *Areas → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: areas.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Áreas field in *Areas → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: areas.default.primary.areas[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	areas: prismic.GroupField<Simplify<AreasSliceDefaultPrimaryAreasItem>>;
}

/**
 * Default variation for Areas Slice
 *
 * - **API ID**: `default`
 * - **Description**: Áreas
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AreasSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AreasSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Areas*
 */
type AreasSliceVariation = AreasSliceDefault

/**
 * Areas Shared Slice
 *
 * - **API ID**: `areas`
 * - **Description**: Selección de áreas de trabajo
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AreasSlice = prismic.SharedSlice<"areas", AreasSliceVariation>;

/**
 * Item in *EnDatos → Default → Primary → Datos*
 */
export interface EnDatosSliceDefaultPrimarySlidesItem {
	/**
	 * Valor field in *EnDatos → Default → Primary → Datos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.slides[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
	
	/**
	 * Etiqueta field in *EnDatos → Default → Primary → Datos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.slides[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
}

/**
 * Primary content in *EnDatos → Default → Primary*
 */
export interface EnDatosSliceDefaultPrimary {
	/**
	 * Tag field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Título field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Enlace (opcional) field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Tipo de fondo field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Imagen
	 * - **API ID Path**: en_datos.default.primary.background_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_type: prismic.SelectField<"Imagen" | "Video", "filled">;
	
	/**
	 * Imagen de fondo field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.background_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	background_image: prismic.ImageField<never>;
	
	/**
	 * Video de fondo field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.background_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	background_video: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Datos field in *EnDatos → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_datos.default.primary.slides[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	slides: prismic.GroupField<Simplify<EnDatosSliceDefaultPrimarySlidesItem>>;
}

/**
 * Default variation for EnDatos Slice
 *
 * - **API ID**: `default`
 * - **Description**: Argentina en datos
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnDatosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EnDatosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EnDatos*
 */
type EnDatosSliceVariation = EnDatosSliceDefault

/**
 * EnDatos Shared Slice
 *
 * - **API ID**: `en_datos`
 * - **Description**: Indicadores con fondo multimedia
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnDatosSlice = prismic.SharedSlice<"en_datos", EnDatosSliceVariation>;

/**
 * Primary content in *EnLosMedios → Default → Primary*
 */
export interface EnLosMediosSliceDefaultPrimary {
	/**
	 * Título field in *EnLosMedios → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_los_medios.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Botón field in *EnLosMedios → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_los_medios.default.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for EnLosMedios Slice
 *
 * - **API ID**: `default`
 * - **Description**: En los medios
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnLosMediosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EnLosMediosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EnLosMedios*
 */
type EnLosMediosSliceVariation = EnLosMediosSliceDefault

/**
 * EnLosMedios Shared Slice
 *
 * - **API ID**: `en_los_medios`
 * - **Description**: Las últimas notas del IAG en los medios
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnLosMediosSlice = prismic.SharedSlice<"en_los_medios", EnLosMediosSliceVariation>;

/**
 * Primary content in *Equipo → Default → Primary*
 */
export interface EquipoSliceDefaultPrimary {
	/**
	 * Título field in *Equipo → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: equipo.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtítulo field in *Equipo → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: equipo.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Texto field in *Equipo → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: equipo.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Default variation for Equipo Slice
 *
 * - **API ID**: `default`
 * - **Description**: Equipo
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EquipoSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EquipoSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Equipo*
 */
type EquipoSliceVariation = EquipoSliceDefault

/**
 * Equipo Shared Slice
 *
 * - **API ID**: `equipo`
 * - **Description**: Presentación del equipo y grilla automática de integrantes
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EquipoSlice = prismic.SharedSlice<"equipo", EquipoSliceVariation>;

/**
 * Primary content in *Eventos → Default → Primary*
 */
export interface EventosSliceDefaultPrimary {
	/**
	 * Título field in *Eventos → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: eventos.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
}

/**
 * Default variation for Eventos Slice
 *
 * - **API ID**: `default`
 * - **Description**: Próximos encuentros
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EventosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EventosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Eventos*
 */
type EventosSliceVariation = EventosSliceDefault

/**
 * Eventos Shared Slice
 *
 * - **API ID**: `eventos`
 * - **Description**: Próximos eventos ordenados por fecha
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EventosSlice = prismic.SharedSlice<"eventos", EventosSliceVariation>;

/**
 * Item in *HomeHero → Default → Primary → Botones (máximo 2 visibles)*
 */
export interface HomeHeroSliceDefaultPrimaryButtonsItem {
	/**
	 * Botón field in *HomeHero → Default → Primary → Botones (máximo 2 visibles)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.buttons[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *HomeHero → Default → Primary*
 */
export interface HomeHeroSliceDefaultPrimary {
	/**
	 * Título field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Botones (máximo 2 visibles) field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.buttons[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	buttons: prismic.GroupField<Simplify<HomeHeroSliceDefaultPrimaryButtonsItem>>;
	
	/**
	 * Tipo de fondo field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Video
	 * - **API ID Path**: home_hero.default.primary.background_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_type: prismic.SelectField<"Imagen" | "Video", "filled">;
	
	/**
	 * Imagen de fondo field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.background_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	background_image: prismic.ImageField<never>;
	
	/**
	 * Video de fondo field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.background_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	background_video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Default variation for HomeHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HomeHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *HomeHero*
 */
type HomeHeroSliceVariation = HomeHeroSliceDefault

/**
 * HomeHero Shared Slice
 *
 * - **API ID**: `home_hero`
 * - **Description**: Hero de la página de inicio
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeHeroSlice = prismic.SharedSlice<"home_hero", HomeHeroSliceVariation>;

/**
 * Primary content in *Metodologia → Default → Primary*
 */
export interface MetodologiaSliceDefaultPrimary {
	/**
	 * Título field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto superior field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Texto inferior field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Imagen principal (superior izquierda) field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.main_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	main_image: prismic.ImageField<never>;
	
	/**
	 * Imagen collage (fondo) field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.back_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	back_image: prismic.ImageField<never>;
	
	/**
	 * Imagen collage (frente) field in *Metodologia → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metodologia.default.primary.front_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	front_image: prismic.ImageField<never>;
}

/**
 * Default variation for Metodologia Slice
 *
 * - **API ID**: `default`
 * - **Description**: Metodología
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MetodologiaSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MetodologiaSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Metodologia*
 */
type MetodologiaSliceVariation = MetodologiaSliceDefault

/**
 * Metodologia Shared Slice
 *
 * - **API ID**: `metodologia`
 * - **Description**: Metodología con textos y tres imágenes
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MetodologiaSlice = prismic.SharedSlice<"metodologia", MetodologiaSliceVariation>;

/**
 * Primary content in *Mision → Default → Primary*
 */
export interface MisionSliceDefaultPrimary {
	/**
	 * Título field in *Mision → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: mision.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *Mision → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: mision.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Imagen superior field in *Mision → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: mision.default.primary.top_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	top_image: prismic.ImageField<never>;
	
	/**
	 * Imagen lateral field in *Mision → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: mision.default.primary.side_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	side_image: prismic.ImageField<never>;
	
	/**
	 * Imagen inferior field in *Mision → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: mision.default.primary.bottom_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	bottom_image: prismic.ImageField<never>;
}

/**
 * Default variation for Mision Slice
 *
 * - **API ID**: `default`
 * - **Description**: Misión
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MisionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MisionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Mision*
 */
type MisionSliceVariation = MisionSliceDefault

/**
 * Mision Shared Slice
 *
 * - **API ID**: `mision`
 * - **Description**: Misión con título, texto y tres imágenes
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MisionSlice = prismic.SharedSlice<"mision", MisionSliceVariation>;

/**
 * Primary content in *Novedades → Default → Primary*
 */
export interface NovedadesSliceDefaultPrimary {
	/**
	 * Tag field in *Novedades → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.default.primary.tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Título field in *Novedades → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *Novedades → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: novedades.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Default variation for Novedades Slice
 *
 * - **API ID**: `default`
 * - **Description**: Novedades
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NovedadesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<NovedadesSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Novedades*
 */
type NovedadesSliceVariation = NovedadesSliceDefault

/**
 * Novedades Shared Slice
 *
 * - **API ID**: `novedades`
 * - **Description**: Las tres publicaciones más recientes
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NovedadesSlice = prismic.SharedSlice<"novedades", NovedadesSliceVariation>;

/**
 * Primary content in *PageHero → Default → Primary*
 */
export interface PageHeroSliceDefaultPrimary {
	/**
	 * Título field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page_hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page_hero.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Botón (opcional) field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page_hero.default.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Tipo de fondo field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Imagen
	 * - **API ID Path**: page_hero.default.primary.background_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_type: prismic.SelectField<"Imagen" | "Video", "filled">;
	
	/**
	 * Imagen de fondo field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page_hero.default.primary.background_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	background_image: prismic.ImageField<never>;
	
	/**
	 * Video de fondo field in *PageHero → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page_hero.default.primary.background_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	background_video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Default variation for PageHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Page hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PageHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PageHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *PageHero*
 */
type PageHeroSliceVariation = PageHeroSliceDefault

/**
 * PageHero Shared Slice
 *
 * - **API ID**: `page_hero`
 * - **Description**: Cabecera de página con fondo de imagen o video
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PageHeroSlice = prismic.SharedSlice<"page_hero", PageHeroSliceVariation>;

/**
 * Primary content in *Publicaciones → Default → Primary*
 */
export interface PublicacionesSliceDefaultPrimary {
	/**
	 * Tag field in *Publicaciones → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publicaciones.default.primary.tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Título field in *Publicaciones → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publicaciones.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Tipo de fondo field in *Publicaciones → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Imagen
	 * - **API ID Path**: publicaciones.default.primary.background_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_type: prismic.SelectField<"Imagen" | "Video", "filled">;
	
	/**
	 * Imagen de fondo field in *Publicaciones → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publicaciones.default.primary.background_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	background_image: prismic.ImageField<never>;
	
	/**
	 * Video de fondo field in *Publicaciones → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publicaciones.default.primary.background_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	background_video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Default variation for Publicaciones Slice
 *
 * - **API ID**: `default`
 * - **Description**: Publicaciones
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PublicacionesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PublicacionesSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Publicaciones*
 */
type PublicacionesSliceVariation = PublicacionesSliceDefault

/**
 * Publicaciones Shared Slice
 *
 * - **API ID**: `publicaciones`
 * - **Description**: Cabecera y listado de publicaciones
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PublicacionesSlice = prismic.SharedSlice<"publicaciones", PublicacionesSliceVariation>;

/**
 * Item in *QueHacemos → Default → Primary → Acordeón*
 */
export interface QueHacemosSliceDefaultPrimaryItemsItem {
	/**
	 * Título acordeón field in *QueHacemos → Default → Primary → Acordeón*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: que_hacemos.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Título izquierda field in *QueHacemos → Default → Primary → Acordeón*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: que_hacemos.default.primary.items[].left_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	left_title: prismic.RichTextField;
	
	/**
	 * Texto derecha field in *QueHacemos → Default → Primary → Acordeón*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: que_hacemos.default.primary.items[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Primary content in *QueHacemos → Default → Primary*
 */
export interface QueHacemosSliceDefaultPrimary {
	/**
	 * Título field in *QueHacemos → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: que_hacemos.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Acordeón field in *QueHacemos → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: que_hacemos.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<QueHacemosSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for QueHacemos Slice
 *
 * - **API ID**: `default`
 * - **Description**: Qué hacemos
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type QueHacemosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<QueHacemosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *QueHacemos*
 */
type QueHacemosSliceVariation = QueHacemosSliceDefault

/**
 * QueHacemos Shared Slice
 *
 * - **API ID**: `que_hacemos`
 * - **Description**: Acordeón de actividades
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type QueHacemosSlice = prismic.SharedSlice<"que_hacemos", QueHacemosSliceVariation>;

/**
 * Item in *UltimasNoticias → Default → Primary → Slides*
 */
export interface UltimasNoticiasSliceDefaultPrimarySlidesItem {
	/**
	 * Tag field in *UltimasNoticias → Default → Primary → Slides*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Título field in *UltimasNoticias → Default → Primary → Slides*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *UltimasNoticias → Default → Primary → Slides*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Imagen field in *UltimasNoticias → Default → Primary → Slides*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Botón field in *UltimasNoticias → Default → Primary → Slides*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[].button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *UltimasNoticias → Default → Primary*
 */
export interface UltimasNoticiasSliceDefaultPrimary {
	/**
	 * Slides field in *UltimasNoticias → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ultimas_noticias.default.primary.slides[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	slides: prismic.GroupField<Simplify<UltimasNoticiasSliceDefaultPrimarySlidesItem>>;
}

/**
 * Default variation for UltimasNoticias Slice
 *
 * - **API ID**: `default`
 * - **Description**: Slides manuales con tag, título, texto, imagen y botón
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type UltimasNoticiasSliceDefault = prismic.SharedSliceVariation<"default", Simplify<UltimasNoticiasSliceDefaultPrimary>, never>;

/**
 * Slice variation for *UltimasNoticias*
 */
type UltimasNoticiasSliceVariation = UltimasNoticiasSliceDefault

/**
 * UltimasNoticias Shared Slice
 *
 * - **API ID**: `ultimas_noticias`
 * - **Description**: Slider de noticias cargadas manualmente
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type UltimasNoticiasSlice = prismic.SharedSlice<"ultimas_noticias", UltimasNoticiasSliceVariation>;

/**
 * Item in *Valores → Default → Primary → Valores*
 */
export interface ValoresSliceDefaultPrimaryValuesItem {
	/**
	 * Título field in *Valores → Default → Primary → Valores*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: valores.default.primary.values[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Texto field in *Valores → Default → Primary → Valores*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: valores.default.primary.values[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Primary content in *Valores → Default → Primary*
 */
export interface ValoresSliceDefaultPrimary {
	/**
	 * Título field in *Valores → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: valores.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Valores field in *Valores → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: valores.default.primary.values[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	values: prismic.GroupField<Simplify<ValoresSliceDefaultPrimaryValuesItem>>;
}

/**
 * Default variation for Valores Slice
 *
 * - **API ID**: `default`
 * - **Description**: Valores
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ValoresSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ValoresSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Valores*
 */
type ValoresSliceVariation = ValoresSliceDefault

/**
 * Valores Shared Slice
 *
 * - **API ID**: `valores`
 * - **Description**: Título y listado de valores
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ValoresSlice = prismic.SharedSlice<"valores", ValoresSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AutorDocument,
			AutorDocumentData,
			CategoriaDocument,
			CategoriaDocumentData,
			CategoriaPublicacionDocument,
			CategoriaPublicacionDocumentData,
			EventosDocument,
			EventosDocumentData,
			FooterDocument,
			FooterDocumentData,
			FooterDocumentDataMenuItem,
			FooterDocumentDataSocialLinksItem,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			MediosDocument,
			MediosDocumentData,
			MenuDocument,
			MenuDocumentData,
			MenuDocumentDataItemsItem,
			NovedadesDocument,
			NovedadesDocumentData,
			NovedadesDocumentDataSlicesSlice,
			NovedadesDocumentDataCategoriesItem,
			NovedadesDocumentDataAuthorsItem,
			NovedadesDocumentDataGalleryItem,
			NovedadesDocumentDataDownloadsItem,
			NovedadesDocumentDataRelatedItem,
			PaginaDocument,
			PaginaDocumentData,
			PaginaDocumentDataSlicesSlice,
			TeamDocument,
			TeamDocumentData,
			AllDocumentTypes,
			AreasSlice,
			AreasSliceDefaultPrimaryAreasItem,
			AreasSliceDefaultPrimary,
			AreasSliceVariation,
			AreasSliceDefault,
			EnDatosSlice,
			EnDatosSliceDefaultPrimarySlidesItem,
			EnDatosSliceDefaultPrimary,
			EnDatosSliceVariation,
			EnDatosSliceDefault,
			EnLosMediosSlice,
			EnLosMediosSliceDefaultPrimary,
			EnLosMediosSliceVariation,
			EnLosMediosSliceDefault,
			EquipoSlice,
			EquipoSliceDefaultPrimary,
			EquipoSliceVariation,
			EquipoSliceDefault,
			EventosSlice,
			EventosSliceDefaultPrimary,
			EventosSliceVariation,
			EventosSliceDefault,
			HomeHeroSlice,
			HomeHeroSliceDefaultPrimaryButtonsItem,
			HomeHeroSliceDefaultPrimary,
			HomeHeroSliceVariation,
			HomeHeroSliceDefault,
			MetodologiaSlice,
			MetodologiaSliceDefaultPrimary,
			MetodologiaSliceVariation,
			MetodologiaSliceDefault,
			MisionSlice,
			MisionSliceDefaultPrimary,
			MisionSliceVariation,
			MisionSliceDefault,
			NovedadesSlice,
			NovedadesSliceDefaultPrimary,
			NovedadesSliceVariation,
			NovedadesSliceDefault,
			PageHeroSlice,
			PageHeroSliceDefaultPrimary,
			PageHeroSliceVariation,
			PageHeroSliceDefault,
			PublicacionesSlice,
			PublicacionesSliceDefaultPrimary,
			PublicacionesSliceVariation,
			PublicacionesSliceDefault,
			QueHacemosSlice,
			QueHacemosSliceDefaultPrimaryItemsItem,
			QueHacemosSliceDefaultPrimary,
			QueHacemosSliceVariation,
			QueHacemosSliceDefault,
			UltimasNoticiasSlice,
			UltimasNoticiasSliceDefaultPrimarySlidesItem,
			UltimasNoticiasSliceDefaultPrimary,
			UltimasNoticiasSliceVariation,
			UltimasNoticiasSliceDefault,
			ValoresSlice,
			ValoresSliceDefaultPrimaryValuesItem,
			ValoresSliceDefaultPrimary,
			ValoresSliceVariation,
			ValoresSliceDefault
		}
	}
}