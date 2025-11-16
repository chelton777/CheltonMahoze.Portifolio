import { Navigation } from '@/components/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const financeTemplates = [
  {
    title: 'Dashboard de Controle Financeiro',
    description: 'Interface completa para gestão de receitas, despesas e investimentos com gráficos interativos',
    image: '/financial-dashboard.png',
    tags: ['Dashboard', 'Data Viz', 'Mobile First'],
    features: ['Gráficos em tempo real', 'Categorização automática', 'Relatórios personalizados'],
  },
  {
    title: 'App de Orçamento Pessoal',
    description: 'Aplicativo minimalista para planejamento e acompanhamento de orçamento mensal',
    image: '/budget-app-mobile-interface.jpg',
    tags: ['Mobile', 'Minimalista', 'UX'],
    features: ['Planejamento mensal', 'Alertas de gastos', 'Metas financeiras'],
  },
  {
    title: 'Plataforma de Investimentos',
    description: 'Sistema completo para análise e gestão de portfólio de investimentos',
    image: '/investment-platform-interface.jpg',
    tags: ['Web App', 'Analytics', 'Real-time'],
    features: ['Análise de portfólio', 'Cotações em tempo real', 'Simulações'],
  },
  {
    title: 'Carteira Digital',
    description: 'App para gerenciamento de cartões, pagamentos e transferências',
    image: '/digital-wallet-app-interface.jpg',
    tags: ['Mobile', 'Fintech', 'Payments'],
    features: ['Pagamentos rápidos', 'QR Code', 'Histórico detalhado'],
  },
]

export default function FinancasTemplates() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <Link href="/#projects">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Voltar para projetos
            </Button>
          </Link>

          <div className="space-y-6 mb-16">
            <div className="inline-block">
              <Badge className="text-sm px-4 py-1">Templates de Finanças</Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Apps de Finanças Pessoais
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Coleção de templates e designs para aplicativos financeiros, focados em usabilidade,
              clareza de informações e experiência intuitiva para gestão de finanças pessoais.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {financeTemplates.map((template, index) => (
              <Card key={index} className="overflow-hidden border-border hover:border-accent transition-all duration-300 group">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={template.image || "/placeholder.svg"}
                    alt={template.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">
                      {template.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {template.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <ul className="space-y-2 pt-2">
                    {template.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
