import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

/**
 * Тема справочника: сдержанный синий акцент, графитовый текст,
 * бумажные поверхности, малые радиусы и никаких теней у карточек.
 */
export const AppPreset = definePreset(Aura, {
  primitive: {
    borderRadius: {
      none: '0',
      xs: '2px',
      sm: '4px',
      md: '6px',
      lg: '8px',
      xl: '10px',
    },
  },
  semantic: {
    primary: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#E5E5E5',
      300: '#D4D4D4',
      400: '#A3A3A3',
      500: '#111111',
      600: '#000000',
      700: '#000000',
      800: '#000000',
      900: '#000000',
      950: '#000000',
    },
    colorScheme: {
      light: {
        primary: {
          color: '#111111',
          contrastColor: '#FFFFFF',
          hoverColor: '#000000',
          activeColor: '#000000',
        },
        surface: {
          0: '#FFFFFF',
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#020617',
        },
        content: {
          background: '#FFFFFF',
          hoverBackground: '#F8FAFC',
          borderColor: '#E2E8F0',
          color: '#111827',
          hoverColor: '#0F172A',
        },
        text: {
          color: '#111827',
          hoverColor: '#0F172A',
          mutedColor: '#4B5563',
          hoverMutedColor: '#374151',
        },
        formField: {
          borderRadius: '6px',
          paddingX: '0.75rem',
          paddingY: '0.4rem',
          fontSize: '0.875rem',
          sm: { fontSize: '0.8125rem', paddingX: '0.625rem', paddingY: '0.3rem' },
          lg: { fontSize: '0.9375rem', paddingX: '0.875rem', paddingY: '0.5rem' },
        },
        focusRing: {
          width: '2px',
          style: 'solid',
          color: '#111111',
          offset: '2px',
          shadow: 'none',
        },
        overlay: {
          modal: {
            borderRadius: '10px',
            padding: '1.25rem',
          },
          popover: {
            borderRadius: '8px',
          },
        },
        navigation: {
          item: {
            borderRadius: '6px',
          },
        },
      },
    },
  },
  components: {
    button: {
      root: {
        borderRadius: '6px',
        paddingX: '0.75rem',
        paddingY: '0.45rem',
        gap: '0.4rem',
        label: { fontWeight: '500' },
        sm: { paddingX: '0.625rem', paddingY: '0.35rem', fontSize: '0.8125rem' },
      },
    },
    card: {
      root: {
        borderRadius: '8px',
        shadow: 'none',
      },
      body: { padding: '0' },
    },
    dialog: {
      root: { borderRadius: '10px' },
      title: { fontSize: '1rem', fontWeight: '600' },
    },
    datatable: {
      headerCell: { padding: '0.55rem 0.875rem' },
      bodyCell: { padding: '0.6rem 0.875rem' },
    },
    tag: {
      root: {
        fontSize: '0.6875rem',
        fontWeight: '600',
        padding: '0.15rem 0.45rem',
        borderRadius: '4px',
      },
    },
    breadcrumb: {
      root: { padding: '0', background: 'transparent', gap: '0.35rem' },
      item: { gap: '0.35rem' },
    },
  },
})
