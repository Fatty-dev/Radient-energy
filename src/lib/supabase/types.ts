export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type ProductCategory = 'ev-chargers' | 'accessories' | 'battery-storage';
export type ProjectFamily = 'parks' | 'chargerezq';
export type ProjectStatus = 'project' | 'platform' | 'concept';
export type EnquiryType = 'investment' | 'technology' | 'delivery' | 'project' | 'public-sector' | 'strategic';
export type EnquiryStatus = 'new' | 'read' | 'replied' | 'archived';
export type InsightStatus = 'draft' | 'in_preparation' | 'published';
export type PillarTone = 'technology' | 'capability';

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          part_no: string;
          supplier_part_no: string | null;
          category: ProductCategory;
          subcategory: string | null;
          price: number;
          image: string;
          description: string;
          features: string[];
          specifications: Json;
          warranty: string | null;
          notes: string[];
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          part_no: string;
          supplier_part_no?: string | null;
          category: ProductCategory;
          subcategory?: string | null;
          price: number;
          image: string;
          description: string;
          features?: string[];
          specifications?: Json;
          warranty?: string | null;
          notes?: string[];
          is_active?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          part_no?: string;
          supplier_part_no?: string | null;
          category?: ProductCategory;
          subcategory?: string | null;
          price?: number;
          image?: string;
          description?: string;
          features?: string[];
          specifications?: Json;
          warranty?: string | null;
          notes?: string[];
          is_active?: boolean;
          sort_order?: number;
        };
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          name: string;
          short_name: string;
          family: ProjectFamily;
          status: ProjectStatus;
          status_label: string;
          featured: boolean;
          tagline: string;
          summary: string;
          home_summary: string;
          applications_line: string;
          image: string | null;
          image_alt: string;
          image_placeholder: string;
          concept: Json;
          is_concept: boolean;
          combines: Json;
          applications: Json;
          status_panel: Json;
          related: string[];
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          slug: string;
          name: string;
          short_name: string;
          family: ProjectFamily;
          status: ProjectStatus;
          status_label: string;
          featured?: boolean;
          tagline: string;
          summary: string;
          home_summary: string;
          applications_line: string;
          image?: string | null;
          image_alt: string;
          image_placeholder: string;
          concept: Json;
          is_concept?: boolean;
          combines: Json;
          applications: Json;
          status_panel: Json;
          related?: string[];
          is_active?: boolean;
          sort_order?: number;
        };
        Update: {
          slug?: string;
          name?: string;
          short_name?: string;
          family?: ProjectFamily;
          status?: ProjectStatus;
          status_label?: string;
          featured?: boolean;
          tagline?: string;
          summary?: string;
          home_summary?: string;
          applications_line?: string;
          image?: string | null;
          image_alt?: string;
          image_placeholder?: string;
          concept?: Json;
          is_concept?: boolean;
          combines?: Json;
          applications?: Json;
          status_panel?: Json;
          related?: string[];
          is_active?: boolean;
          sort_order?: number;
        };
      };
      site_settings: {
        Row: {
          id: number;
          name: string;
          short_name: string;
          description: string;
          tagline: string;
          address: string;
          email: string;
          phone: string;
          linkedin: string | null;
          jurisdiction: string;
          company_number: string;
          year: number;
          disclaimer: string | null;
          updated_at: string;
        };
        Insert: {
          name: string;
          short_name: string;
          description: string;
          tagline: string;
          address: string;
          email: string;
          phone: string;
          linkedin?: string | null;
          jurisdiction: string;
          company_number: string;
          year?: number;
          disclaimer?: string | null;
        };
        Update: {
          name?: string;
          short_name?: string;
          description?: string;
          tagline?: string;
          address?: string;
          email?: string;
          phone?: string;
          linkedin?: string | null;
          jurisdiction?: string;
          company_number?: string;
          year?: number;
          disclaimer?: string | null;
        };
      };
      enquiries: {
        Row: {
          id: string;
          type: EnquiryType;
          name: string;
          organisation: string;
          email: string;
          country: string | null;
          message: string;
          project: string | null;
          status: EnquiryStatus;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          type: EnquiryType;
          name: string;
          organisation: string;
          email: string;
          country?: string | null;
          message: string;
          project?: string | null;
          status?: EnquiryStatus;
          notes?: string | null;
        };
        Update: {
          type?: EnquiryType;
          name?: string;
          organisation?: string;
          email?: string;
          country?: string | null;
          message?: string;
          project?: string | null;
          status?: EnquiryStatus;
          notes?: string | null;
        };
      };
      media: {
        Row: {
          id: string;
          filename: string;
          original_filename: string;
          mime_type: string;
          size: number;
          url: string;
          alt_text: string | null;
          folder: string;
          created_at: string;
        };
        Insert: {
          filename: string;
          original_filename: string;
          mime_type: string;
          size: number;
          url: string;
          alt_text?: string | null;
          folder?: string;
        };
        Update: {
          filename?: string;
          original_filename?: string;
          mime_type?: string;
          size?: number;
          url?: string;
          alt_text?: string | null;
          folder?: string;
        };
      };
      admin_sessions: {
        Row: {
          id: string;
          token: string;
          ip_address: string | null;
          user_agent: string | null;
          created_at: string;
          expires_at: string;
        };
        Insert: {
          token: string;
          ip_address?: string | null;
          user_agent?: string | null;
          expires_at: string;
        };
        Update: {
          token?: string;
          ip_address?: string | null;
          user_agent?: string | null;
          expires_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          guest_email: string;
          status: OrderStatus;
          subtotal: number;
          vat: number;
          shipping: number;
          total: number;
          shipping_address: Json;
          billing_address: Json | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number?: string;
          guest_email: string;
          status?: OrderStatus;
          subtotal: number;
          vat: number;
          shipping?: number;
          total: number;
          shipping_address: Json;
          billing_address?: Json | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          guest_email?: string;
          status?: OrderStatus;
          subtotal?: number;
          vat?: number;
          shipping?: number;
          total?: number;
          shipping_address?: Json;
          billing_address?: Json | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          product_name: string;
          product_part_no: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          product_name: string;
          product_part_no: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          product_name?: string;
          product_part_no?: string;
          quantity?: number;
          unit_price?: number;
          total_price?: number;
          created_at?: string;
        };
      };
      industries: {
        Row: {
          id: string;
          title: string;
          text: string;
          relevant: Json;
          show_on_home: boolean;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          title: string;
          text: string;
          relevant?: Json;
          show_on_home?: boolean;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          title?: string;
          text?: string;
          relevant?: Json;
          show_on_home?: boolean;
          sort_order?: number;
          is_active?: boolean;
        };
      };
      partnerships: {
        Row: {
          id: string;
          eyebrow: string;
          heading: string;
          intro: string;
          bullets: string[];
          note: string | null;
          cta: string;
          enquiry_type: string;
          show_on_home: boolean;
          home_title: string | null;
          home_text: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          eyebrow: string;
          heading: string;
          intro: string;
          bullets?: string[];
          note?: string | null;
          cta: string;
          enquiry_type: string;
          show_on_home?: boolean;
          home_title?: string | null;
          home_text?: string | null;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          eyebrow?: string;
          heading?: string;
          intro?: string;
          bullets?: string[];
          note?: string | null;
          cta?: string;
          enquiry_type?: string;
          show_on_home?: boolean;
          home_title?: string | null;
          home_text?: string | null;
          sort_order?: number;
          is_active?: boolean;
        };
      };
      insights: {
        Row: {
          id: string;
          slug: string;
          category: string;
          title: string;
          summary: string;
          content: string | null;
          image: string | null;
          status: InsightStatus;
          published_at: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          slug: string;
          category: string;
          title: string;
          summary: string;
          content?: string | null;
          image?: string | null;
          status?: InsightStatus;
          published_at?: string | null;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          slug?: string;
          category?: string;
          title?: string;
          summary?: string;
          content?: string | null;
          image?: string | null;
          status?: InsightStatus;
          published_at?: string | null;
          sort_order?: number;
          is_active?: boolean;
        };
      };
      solutions_pillars: {
        Row: {
          id: string;
          number: string;
          slug: string;
          title: string;
          short_title: string;
          icon: string;
          tone: PillarTone;
          tone_label: string;
          home_summary: string;
          description: string;
          tags: string[];
          connects: string;
          seen_in: string[];
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          number: string;
          slug: string;
          title: string;
          short_title: string;
          icon: string;
          tone: PillarTone;
          tone_label: string;
          home_summary: string;
          description: string;
          tags?: string[];
          connects: string;
          seen_in?: string[];
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          number?: string;
          slug?: string;
          title?: string;
          short_title?: string;
          icon?: string;
          tone?: PillarTone;
          tone_label?: string;
          home_summary?: string;
          description?: string;
          tags?: string[];
          connects?: string;
          seen_in?: string[];
          sort_order?: number;
          is_active?: boolean;
        };
      };
      solutions_system_flow: {
        Row: {
          id: string;
          step: string;
          title: string;
          text: string;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          step: string;
          title: string;
          text: string;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          step?: string;
          title?: string;
          text?: string;
          sort_order?: number;
          is_active?: boolean;
        };
      };
      solutions_challenges: {
        Row: {
          id: string;
          title: string;
          text: string;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          title: string;
          text: string;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          title?: string;
          text?: string;
          sort_order?: number;
          is_active?: boolean;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      order_status: OrderStatus;
    };
  };
}

// Helper types
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type DbProduct = Database['public']['Tables']['products']['Row'];
export type DbProject = Database['public']['Tables']['projects']['Row'];
export type SiteSettings = Database['public']['Tables']['site_settings']['Row'];
export type Enquiry = Database['public']['Tables']['enquiries']['Row'];
export type Media = Database['public']['Tables']['media']['Row'];
export type AdminSession = Database['public']['Tables']['admin_sessions']['Row'];

export type OrderWithItems = Order & {
  order_items: OrderItem[];
};

// Content types
export type DbIndustry = Database['public']['Tables']['industries']['Row'];
export type DbPartnership = Database['public']['Tables']['partnerships']['Row'];
export type DbInsight = Database['public']['Tables']['insights']['Row'];
export type DbPillar = Database['public']['Tables']['solutions_pillars']['Row'];
export type DbSystemFlow = Database['public']['Tables']['solutions_system_flow']['Row'];
export type DbChallenge = Database['public']['Tables']['solutions_challenges']['Row'];
