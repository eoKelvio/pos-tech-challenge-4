// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      "babel-preset-expo",
      // 1. NativeWind/Tailwind deve ser o último PRESET
      "nativewind/babel", 
    ],
    plugins: [
      // 2. O plugin react-native-reanimated DEVE ser o ÚLTIMO PLUGIN.
      // 3. Adicione a configuração para desativar ou configurar o recurso 'relativeSourceLocation'.
      [
        "react-native-reanimated/plugin",
        {
          // Esta opção é a causa MAIS COMUM desse erro. 
          // Se precisar usar (por exemplo, em desenvolvimento), garanta que o valor seja booleano:
          relativeSourceLocation: process.env.NODE_ENV === 'development',
          // Opcionalmente, para resolver o erro, você pode simplesmente removê-la ou forçar 'false':
          // relativeSourceLocation: false, 
        }
      ],
    ],
  };
};