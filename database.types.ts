export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agents: {
        Row: {
          branch_id: string | null
          current_lat: number | null
          current_lng: number | null
          id: string
          is_available: boolean | null
          rating: number | null
          service_specialty:
            | Database["public"]["Enums"]["service_type"][]
            | null
          updated_at: string | null
          vehicle_details: Json | null
        }
        Insert: {
          branch_id?: string | null
          current_lat?: number | null
          current_lng?: number | null
          id: string
          is_available?: boolean | null
          rating?: number | null
          service_specialty?:
            | Database["public"]["Enums"]["service_type"][]
            | null
          updated_at?: string | null
          vehicle_details?: Json | null
        }
        Update: {
          branch_id?: string | null
          current_lat?: number | null
          current_lng?: number | null
          id?: string
          is_available?: boolean | null
          rating?: number | null
          service_specialty?:
            | Database["public"]["Enums"]["service_type"][]
            | null
          updated_at?: string | null
          vehicle_details?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "agents_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agents_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      branches: {
        Row: {
          address: string | null
          contact_number: string | null
          created_at: string | null
          id: string
          location_lat: number
          location_lng: number
          name: string
        }
        Insert: {
          address?: string | null
          contact_number?: string | null
          created_at?: string | null
          id?: string
          location_lat: number
          location_lng: number
          name: string
        }
        Update: {
          address?: string | null
          contact_number?: string | null
          created_at?: string | null
          id?: string
          location_lat?: number
          location_lng?: number
          name?: string
        }
        Relationships: []
      }
      ev_batteries: {
        Row: {
          capacity_kwh: number | null
          created_at: string | null
          current_branch_id: string | null
          health_status: Database["public"]["Enums"]["battery_health"] | null
          id: string
          is_available: boolean | null
          model_compatibility: string[] | null
          serial_number: string
        }
        Insert: {
          capacity_kwh?: number | null
          created_at?: string | null
          current_branch_id?: string | null
          health_status?: Database["public"]["Enums"]["battery_health"] | null
          id?: string
          is_available?: boolean | null
          model_compatibility?: string[] | null
          serial_number: string
        }
        Update: {
          capacity_kwh?: number | null
          created_at?: string | null
          current_branch_id?: string | null
          health_status?: Database["public"]["Enums"]["battery_health"] | null
          id?: string
          is_available?: boolean | null
          model_compatibility?: string[] | null
          serial_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "ev_batteries_current_branch_id_fkey"
            columns: ["current_branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory: {
        Row: {
          branch_id: string | null
          id: string
          product_id: string | null
          quantity: number | null
          updated_at: string | null
        }
        Insert: {
          branch_id?: string | null
          id?: string
          product_id?: string | null
          quantity?: number | null
          updated_at?: string | null
        }
        Update: {
          branch_id?: string | null
          id?: string
          product_id?: string | null
          quantity?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          id: string
          order_id: string | null
          price_at_purchase_cents: number
          product_id: string | null
          quantity: number
        }
        Insert: {
          id?: string
          order_id?: string | null
          price_at_purchase_cents: number
          product_id?: string | null
          quantity: number
        }
        Update: {
          id?: string
          order_id?: string | null
          price_at_purchase_cents?: number
          product_id?: string | null
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          agent_id: string | null
          battery_details: Json | null
          branch_id: string | null
          created_at: string | null
          customer_id: string | null
          delivery_address: string | null
          delivery_lat: number
          delivery_lng: number
          fuel_details: Json | null
          id: string
          mechanic_details: Json | null
          mpesa_receipt_number: string | null
          payment_status: string | null
          service_type: Database["public"]["Enums"]["service_type"]
          status: Database["public"]["Enums"]["order_status"] | null
          total_amount_cents: number | null
          updated_at: string | null
        }
        Insert: {
          agent_id?: string | null
          battery_details?: Json | null
          branch_id?: string | null
          created_at?: string | null
          customer_id?: string | null
          delivery_address?: string | null
          delivery_lat: number
          delivery_lng: number
          fuel_details?: Json | null
          id?: string
          mechanic_details?: Json | null
          mpesa_receipt_number?: string | null
          payment_status?: string | null
          service_type: Database["public"]["Enums"]["service_type"]
          status?: Database["public"]["Enums"]["order_status"] | null
          total_amount_cents?: number | null
          updated_at?: string | null
        }
        Update: {
          agent_id?: string | null
          battery_details?: Json | null
          branch_id?: string | null
          created_at?: string | null
          customer_id?: string | null
          delivery_address?: string | null
          delivery_lat?: number
          delivery_lng?: number
          fuel_details?: Json | null
          id?: string
          mechanic_details?: Json | null
          mpesa_receipt_number?: string | null
          payment_status?: string | null
          service_type?: Database["public"]["Enums"]["service_type"]
          status?: Database["public"]["Enums"]["order_status"] | null
          total_amount_cents?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          price_cents: number
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          price_cents: number
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          price_cents?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string | null
          id: string
          phone_number: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          phone_number?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          phone_number?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      battery_health: "excellent" | "good" | "fair" | "poor" | "replace"
      fuel_type: "petrol" | "diesel"
      order_status:
        | "pending"
        | "assigned"
        | "in_transit"
        | "arrived"
        | "in_progress"
        | "completed"
        | "cancelled"
      service_type:
        | "fuel_delivery"
        | "mechanic_dispatch"
        | "ev_battery_swap"
        | "retail_delivery"
        | "emergency_assistance"
      user_role:
        | "customer"
        | "fleet_customer"
        | "mechanic"
        | "fuel_agent"
        | "branch_admin"
        | "system_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      battery_health: ["excellent", "good", "fair", "poor", "replace"],
      fuel_type: ["petrol", "diesel"],
      order_status: [
        "pending",
        "assigned",
        "in_transit",
        "arrived",
        "in_progress",
        "completed",
        "cancelled",
      ],
      service_type: [
        "fuel_delivery",
        "mechanic_dispatch",
        "ev_battery_swap",
        "retail_delivery",
        "emergency_assistance",
      ],
      user_role: [
        "customer",
        "fleet_customer",
        "mechanic",
        "fuel_agent",
        "branch_admin",
        "system_admin",
      ],
    },
  },
} as const
