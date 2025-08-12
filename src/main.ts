import { loadRemoteModule } from '@angular-architects/module-federation';

loadRemoteModule({
  remoteEntry: 'http://localhost:3001/remoteEntry.js',
  remoteName: 'remote_app',
  exposedModule: './Button'
}).then((m) => {
  // Aqui m é o módulo exportado pelo remote, que no caso é o Button React Component
  // Como é React, você pode montar dentro do Angular via ReactDOM.createRoot em um elemento div

  // Ou se preferir, use o Web Component (wc-button) no template Angular, que é mais simples
});

