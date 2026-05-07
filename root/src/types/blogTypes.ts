export interface BlogPostTypes {
  blogPosts: BlogPost[];
}

export interface BlogPost {
  title:       string;
  textContent: Text;
  textSummary: Text;
  image:       Image;
  slug:        string;
  date:        Date;
}

export interface Image {
  url: string;
}

export interface Text {
  raw: Raw;
}

export interface Raw {
  children: RawChild[];
}

export interface RawChild {
  type:     Type;
  children: ChildChild[];
}

export interface ChildChild {
  text: string;
}


export type Type = "paragraph";
