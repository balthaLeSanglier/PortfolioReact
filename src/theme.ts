import { createTheme } from '@mui/material/styles';

let theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
      xxl:2000,
    },
  },
  palette: {
    primary: {
      main: '#174f38',
    },
    secondary: {
      main: '#e13d36',
    },
    background: {
      default: '#f4f6f8', // Couleur de fond par défaut
      paper: '#ffffff', // Couleur de fond des éléments "papier"
    },
    text: {
      primary: '#333333', // Couleur de texte principale
      secondary: '#777777', // Couleur de texte secondaire
    },
    insaRouge:{
      main: '#e13d36',
    },
    iutOrange: {
      main: '#e1c542',
    },
  },
  typography: {
    header: {
      fontSize:"1rem",
      fontWeight:650,
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '1.5rem',
      },
    },
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 800,
      textAlign:'center',
      marginBottom:"5%",
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '3rem',
      },
    },
    h5: {
      fontSize: '1.5rem',
      marginBottom:"5%",
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '2rem',
      },
    },
    subtitle1: {
      fontSize:"1rem",
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '1.5rem',
      },
    },
    body1: {
      fontSize: '1rem',
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '1.25rem',
      },
    },
    body2: {
      fontSize: '1rem',
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '1rem',
      },
    },
    body3: {
      fontSize: '1.25rem',
      [createTheme().breakpoints.up('xl')]: {
        fontSize: '1.5rem',
      },
    },
    button: {
      textTransform: 'none', // Retire la transformation en majuscules
    },
  },
  spacing: 8, // Espacement par défaut de 8px entre les éléments
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8, // Bordure personnalisée pour les boutons
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#174f38',
        },
      },
    },
  },
});

theme = createTheme({
  ...theme,
  palette: {
    ...theme.palette,
    background: {
      ...theme.palette.background,
      default: '#e8f0e8',
      paper: '#ffffff',
    },
    text: {
      ...theme.palette.text,
      primary: '#23372c',
      secondary: '#5d6e61',
    },
  },
  typography: {
    ...theme.typography,
    [theme.breakpoints.up('xl')]: {
      htmlFontSize: 40,
    },
  },
  components: {
    ...theme.components,
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#e8f0e8',
          backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTgwIDE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJmaW5lIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjkyIiBudW1PY3RhdmVzPSIzIiBzZWVkPSIyOSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjxmZUNvbG9yTWF0cml4IHR5cGU9InNhdHVyYXRlIiB2YWx1ZXM9IjAiLz48ZmVDb21wb25lbnRUcmFuc2Zlcj48ZmVGdW5jUiB0eXBlPSJkaXNjcmV0ZSIgdGFibGVWYWx1ZXM9IjAgLjI1IC43NSAxIi8+PGZlRnVuY0cgdHlwZT0iZGlzY3JldGUiIHRhYmxlVmFsdWVzPSIwIC4yNSAuNzUgMSIvPjxmZUZ1bmNCIHR5cGU9ImRpc2NyZXRlIiB0YWJsZVZhbHVlcz0iMCAuMjUgLjc1IDEiLz48L2ZlQ29tcG9uZW50VHJhbnNmZXI+PC9maWx0ZXI+PGZpbHRlciBpZD0iY29hcnNlIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjE2IiBudW1PY3RhdmVzPSIyIiBzZWVkPSIxMSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjxmZUNvbG9yTWF0cml4IHR5cGU9InNhdHVyYXRlIiB2YWx1ZXM9IjAiLz48ZmVDb21wb25lbnRUcmFuc2Zlcj48ZmVGdW5jUiB0eXBlPSJkaXNjcmV0ZSIgdGFibGVWYWx1ZXM9IjAgLjI1IC43NSAxIi8+PGZlRnVuY0cgdHlwZT0iZGlzY3JldGUiIHRhYmxlVmFsdWVzPSIwIC4yNSAuNzUgMSIvPjxmZUZ1bmNCIHR5cGU9ImRpc2NyZXRlIiB0YWJsZVZhbHVlcz0iMCAuMjUgLjc1IDEiLz48L2ZlQ29tcG9uZW50VHJhbnNmZXI+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2ZpbmUpIiBvcGFjaXR5PSIuMjQiLz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjY29hcnNlKSIgb3BhY2l0eT0iLjEyIi8+PC9zdmc+"), radial-gradient(ellipse at var(--green-glow-x, 70%) var(--green-glow-y, 24%), rgba(43, 112, 67, 0.22), transparent 38%), radial-gradient(ellipse var(--red-glow-width, 28%) var(--red-glow-height, 26%) at var(--red-glow-x, 12%) var(--red-glow-y, 16%), rgba(225, 61, 54, 0.2), transparent 100%), radial-gradient(ellipse at var(--yellow-glow-x, 92%) var(--yellow-glow-y, 4%), rgba(225, 197, 66, 0.17), transparent 26%), linear-gradient(135deg, #e8f0e8 0%, #e1eee3 52%, #edf2e8 100%)`,
          backgroundSize: '180px 180px, auto, auto, auto, auto',
          backgroundAttachment: 'fixed',
        },
      },
    },
  },
});


export default theme;
