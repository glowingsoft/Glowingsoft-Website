declare module '@tawk.to/tawk-messenger-react' {
  import { Component } from 'react';

  interface TawkMessengerReactProps {
    propertyId: string;
    widgetId?: string;
    ref?: any;
    onLoad?: () => void;
    onStatusChange?: (status: string) => void;
    onChatMaximized?: () => void;
    onChatMinimized?: () => void;
    onChatHidden?: () => void;
    onChatStarted?: () => void;
    onChatEnded?: () => void;
    onPrechatSubmit?: (data: any) => void;
    onOfflineSubmit?: (data: any) => void;
    onChatMessageVisitor?: (message: any) => void;
    onChatMessageAgent?: (message: any) => void;
    onChatMessageSystem?: (message: any) => void;
    onAgentJoinChat?: (data: any) => void;
    onAgentLeaveChat?: (data: any) => void;
    onChatSatisfaction?: (satisfaction: any) => void;
    onVisitorNameChanged?: (visitorName: any) => void;
    onFileUpload?: (link: string) => void;
    onTagsUpdated?: (tags: any) => void;
    onUnreadCountChanged?: (unreadCount: any) => void;
  }

  class TawkMessengerReact extends Component<TawkMessengerReactProps> {}

  export default TawkMessengerReact;
}
