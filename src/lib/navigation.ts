import {
  BarChart3, Beef, Building2, Calculator, ClipboardList,
  DollarSign, Egg, FileText, Settings, ShoppingCart,
  Sprout, Weight, Warehouse
} from "lucide-react";

export const navigation = [
  ["Dashboard", "/dashboard", BarChart3],
  ["Propriedades", "/propriedades", Building2],
  ["Rebanho", "/rebanho", Beef],
  ["Lotes", "/lotes", ClipboardList],
  ["Confinamento", "/confinamento", Warehouse],
  ["Alimentação", "/alimentacao", Sprout],
  ["Pesagens", "/pesagens", Weight],
  ["Desempenho", "/desempenho", Egg],
  ["Estoque", "/estoque", Warehouse],
  ["Financeiro", "/financeiro", DollarSign],
  ["Compras e vendas", "/compras-vendas", ShoppingCart],
  ["Relatórios", "/relatorios", FileText],
  ["Configurações", "/configuracoes", Settings],
] as const;
