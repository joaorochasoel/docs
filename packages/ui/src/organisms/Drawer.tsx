import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type PressableProps,
  type ViewProps,
} from 'react-native';

import { designTokens } from '../quarks';

type DrawerPlacement = 'bottom' | 'right' | 'auto';

type DrawerContextValue = {
  open: boolean;
  setOpen: (nextOpen: boolean) => void;
  dismissible: boolean;
  closeOnOverlayPress: boolean;
  closeOnEscape: boolean;
  resolvedPlacement: Exclude<DrawerPlacement, 'auto'>;
  enableSwipeToClose: boolean;
  titleId: string;
  descriptionId: string;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext(component: string) {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error(`${component} must be used within Drawer.Root`);
  }
  return context;
}

function isDefaultPrevented(event: GestureResponderEvent) {
  return 'defaultPrevented' in event ? Boolean((event as { defaultPrevented?: boolean }).defaultPrevented) : false;
}

function getFocusableElements(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => !element.hasAttribute('disabled') && !element.getAttribute('aria-hidden'));
}

function useControllableOpenState({
  open,
  defaultOpen,
  onOpenChange,
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : uncontrolledOpen;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );

  return [currentOpen, setOpen] as const;
}

function useResolvedPlacement(placement: DrawerPlacement) {
  const [resolvedPlacement, setResolvedPlacement] = useState<Exclude<DrawerPlacement, 'auto'>>('bottom');

  useEffect(() => {
    if (placement !== 'auto') {
      setResolvedPlacement(placement);
      return;
    }

    if (Platform.OS !== 'web') {
      setResolvedPlacement('bottom');
      return;
    }

    const syncPlacement = () => {
      setResolvedPlacement(window.innerWidth >= 1024 ? 'right' : 'bottom');
    };

    syncPlacement();
    window.addEventListener('resize', syncPlacement);

    return () => {
      window.removeEventListener('resize', syncPlacement);
    };
  }, [placement]);

  return resolvedPlacement;
}

export interface DrawerRootProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  dismissible?: boolean;
  closeOnOverlayPress?: boolean;
  closeOnEscape?: boolean;
  placement?: DrawerPlacement;
  enableSwipeToClose?: boolean;
}

export function DrawerRoot({
  children,
  open,
  defaultOpen,
  onOpenChange,
  dismissible = true,
  closeOnOverlayPress = true,
  closeOnEscape = true,
  placement = 'auto',
  enableSwipeToClose = true,
}: DrawerRootProps) {
  const [resolvedOpen, setResolvedOpen] = useControllableOpenState({ open, defaultOpen, onOpenChange });
  const resolvedPlacement = useResolvedPlacement(placement);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (Platform.OS !== 'web' || !resolvedOpen || !dismissible || !closeOnEscape) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setResolvedOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeOnEscape, dismissible, resolvedOpen, setResolvedOpen]);

  const contextValue = useMemo<DrawerContextValue>(
    () => ({
      open: resolvedOpen,
      setOpen: setResolvedOpen,
      dismissible,
      closeOnOverlayPress,
      closeOnEscape,
      resolvedPlacement,
      enableSwipeToClose,
      titleId,
      descriptionId,
    }),
    [
      closeOnEscape,
      closeOnOverlayPress,
      descriptionId,
      dismissible,
      enableSwipeToClose,
      resolvedOpen,
      resolvedPlacement,
      setResolvedOpen,
      titleId,
    ],
  );

  return <DrawerContext.Provider value={contextValue}>{children}</DrawerContext.Provider>;
}

export interface DrawerTriggerProps extends PressableProps {
  children: ReactNode;
  asChild?: boolean;
}

export function DrawerTrigger({ children, asChild = false, onPress, ...props }: DrawerTriggerProps) {
  const { open, setOpen } = useDrawerContext('Drawer.Trigger');

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      onPress?.(event);
      if (!isDefaultPrevented(event)) {
        setOpen(true);
      }
    },
    [onPress, setOpen],
  );

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ onPress?: PressableProps['onPress'] }>;

    return cloneElement(child, {
      ...props,
      onPress: (event: GestureResponderEvent) => {
        child.props.onPress?.(event);
        if (!isDefaultPrevented(event)) {
          handlePress(event);
        }
      },
    });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={handlePress}
      {...props}
    >
      {children}
    </Pressable>
  );
}

export interface DrawerPortalProps {
  children: ReactNode;
}

export function DrawerPortal({ children }: DrawerPortalProps) {
  const { open, dismissible, setOpen } = useDrawerContext('Drawer.Portal');
  const [portalNode, setPortalNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      return;
    }

    const node = document.createElement('div');
    node.setAttribute('data-ui-drawer-portal', '');
    document.body.appendChild(node);
    setPortalNode(node);

    return () => {
      document.body.removeChild(node);
      setPortalNode(null);
    };
  }, []);

  if (!open) {
    return null;
  }

  if (Platform.OS === 'web' && portalNode) {
    return createPortal(children as never, portalNode);
  }

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={() => {
        if (dismissible) {
          setOpen(false);
        }
      }}
    >
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.mobileViewport}>
        {children}
      </KeyboardAvoidingView>
    </Modal>
  );
}

export interface DrawerOverlayProps extends PressableProps {}

export function DrawerOverlay({ onPress, ...props }: DrawerOverlayProps) {
  const { closeOnOverlayPress, dismissible, open, setOpen } = useDrawerContext('Drawer.Overlay');

  if (!open) {
    return null;
  }

  const closeIfAllowed = () => {
    if (dismissible && closeOnOverlayPress) {
      setOpen(false);
    }
  };

  if (Platform.OS === 'web') {
    return (
      <div
        aria-hidden="true"
        style={webOverlayStyle}
        onClick={() => {
          closeIfAllowed();
        }}
      />
    );
  }

  return (
    <Pressable
      style={styles.mobileOverlay}
      accessibilityRole="button"
      accessibilityLabel="Fechar painel"
      onPress={(event) => {
        onPress?.(event);
        closeIfAllowed();
      }}
      {...props}
    />
  );
}

export interface DrawerContentProps extends ViewProps {
  children: ReactNode;
}

export function DrawerContent({ children, style, ...props }: DrawerContentProps) {
  const { descriptionId, dismissible, enableSwipeToClose, open, resolvedPlacement, setOpen, titleId } =
    useDrawerContext('Drawer.Content');
  const webContentRef = useRef<HTMLDivElement | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web' || !open) {
      return;
    }

    const previousActive = document.activeElement as HTMLElement | null;
    webContentRef.current?.focus();

    return () => {
      previousActive?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (Platform.OS !== 'web' || !open) {
      return;
    }

    const contentNode = webContentRef.current;
    if (!contentNode) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') {
        return;
      }

      const focusable = getFocusableElements(contentNode);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    contentNode.addEventListener('keydown', onKeyDown);
    return () => {
      contentNode.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  if (Platform.OS === 'web') {
    return (
      <div style={webViewportStyle}>
        <div
          ref={webContentRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          style={resolvedPlacement === 'right' ? webContentRightStyle : webContentBottomStyle}
        >
          {children}
        </div>
      </div>
    );
  }

  const canSwipeClose = enableSwipeToClose && dismissible && resolvedPlacement === 'bottom';

  return (
    <View style={styles.mobileViewport} pointerEvents="box-none">
      <View
        style={[
          styles.mobileContent,
          resolvedPlacement === 'right' ? styles.mobileRightContent : styles.mobileBottomContent,
          style,
        ]}
        onStartShouldSetResponder={() => canSwipeClose}
        onResponderGrant={(event) => {
          touchStartY.current = event.nativeEvent.pageY;
        }}
        onResponderRelease={(event) => {
          if (!canSwipeClose || touchStartY.current === null) {
            return;
          }

          const deltaY = event.nativeEvent.pageY - touchStartY.current;
          if (deltaY > 80) {
            setOpen(false);
          }
          touchStartY.current = null;
        }}
        accessibilityViewIsModal
        {...props}
      >
        {children}
      </View>
    </View>
  );
}

export interface DrawerHeaderProps extends ViewProps {
  children: ReactNode;
}

export function DrawerHeader({ children, style, ...props }: DrawerHeaderProps) {
  return (
    <View style={[styles.header, style]} {...props}>
      {children}
    </View>
  );
}

export interface DrawerTitleProps extends ViewProps {
  children: ReactNode;
}

export function DrawerTitle({ children, ...props }: DrawerTitleProps) {
  const { titleId } = useDrawerContext('Drawer.Title');

  if (Platform.OS === 'web') {
    return (
      <h2 id={titleId} style={webTitleStyle}>
        {children}
      </h2>
    );
  }

  return (
    <View accessibilityRole="header" {...props}>
      {typeof children === 'string' ? <Text style={nativeTitleTextStyle}>{children}</Text> : children}
    </View>
  );
}

export interface DrawerDescriptionProps extends ViewProps {
  children: ReactNode;
}

export function DrawerDescription({ children, ...props }: DrawerDescriptionProps) {
  const { descriptionId } = useDrawerContext('Drawer.Description');

  if (Platform.OS === 'web') {
    return (
      <p id={descriptionId} style={webDescriptionStyle}>
        {children}
      </p>
    );
  }

  return <View {...props}>{typeof children === 'string' ? <Text style={nativeDescriptionTextStyle}>{children}</Text> : children}</View>;
}

export interface DrawerCloseProps extends PressableProps {
  children: ReactNode;
  asChild?: boolean;
}

export function DrawerClose({ children, asChild = false, onPress, ...props }: DrawerCloseProps) {
  const { dismissible, setOpen } = useDrawerContext('Drawer.Close');

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      onPress?.(event);
      if (!isDefaultPrevented(event) && dismissible) {
        setOpen(false);
      }
    },
    [dismissible, onPress, setOpen],
  );

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ onPress?: PressableProps['onPress'] }>;

    return cloneElement(child, {
      ...props,
      onPress: (event: GestureResponderEvent) => {
        child.props.onPress?.(event);
        if (!isDefaultPrevented(event)) {
          handlePress(event);
        }
      },
    });
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

export interface DrawerBodyProps extends ViewProps {
  children: ReactNode;
}

export function DrawerBody({ children, style, ...props }: DrawerBodyProps) {
  return (
    <View style={[styles.body, style]} {...props}>
      {children}
    </View>
  );
}

export interface DrawerFooterProps extends ViewProps {
  children: ReactNode;
}

export function DrawerFooter({ children, style, ...props }: DrawerFooterProps) {
  return (
    <View style={[styles.footer, style]} {...props}>
      {children}
    </View>
  );
}

export const Drawer = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Portal: DrawerPortal,
  Overlay: DrawerOverlay,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Close: DrawerClose,
};

const styles = StyleSheet.create({
  mobileViewport: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  mobileOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  mobileContent: {
    backgroundColor: designTokens.colors.surface,
    borderTopLeftRadius: designTokens.radius.xl,
    borderTopRightRadius: designTokens.radius.xl,
    borderColor: designTokens.colors.border,
    borderWidth: 1,
    paddingTop: designTokens.spacing.md,
    paddingBottom: designTokens.spacing.lg,
    paddingHorizontal: designTokens.spacing.md,
    maxHeight: '88%',
  },
  mobileBottomContent: {
    width: '100%',
  },
  mobileRightContent: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 420,
    maxWidth: '92%',
    borderTopLeftRadius: designTokens.radius.xl,
    borderBottomLeftRadius: designTokens.radius.xl,
    borderTopRightRadius: 0,
  },
  header: {
    gap: designTokens.spacing.xs,
    marginBottom: designTokens.spacing.md,
  },
  body: {
    gap: designTokens.spacing.sm,
  },
  footer: {
    marginTop: designTokens.spacing.md,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: designTokens.spacing.sm,
  },
});

const webViewportStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 80,
  pointerEvents: 'none',
};

const webOverlayStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 80,
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
};

const webContentBaseStyle: CSSProperties = {
  position: 'fixed',
  zIndex: 90,
  backgroundColor: designTokens.colors.surface,
  borderColor: designTokens.colors.border,
  borderWidth: 1,
  borderStyle: 'solid',
  boxShadow: designTokens.shadow.soft,
  pointerEvents: 'auto',
  outline: 'none',
};

const webContentBottomStyle: CSSProperties = {
  ...webContentBaseStyle,
  left: '50%',
  bottom: 0,
  transform: 'translateX(-50%)',
  width: 'min(720px, calc(100vw - 24px))',
  maxHeight: '88vh',
  overflowY: 'auto',
  borderTopLeftRadius: designTokens.radius.xl,
  borderTopRightRadius: designTokens.radius.xl,
  padding: designTokens.spacing.md,
};

const webContentRightStyle: CSSProperties = {
  ...webContentBaseStyle,
  right: 0,
  top: 0,
  bottom: 0,
  width: 'min(460px, 94vw)',
  maxHeight: '100vh',
  overflowY: 'auto',
  borderTopLeftRadius: designTokens.radius.xl,
  borderBottomLeftRadius: designTokens.radius.xl,
  padding: designTokens.spacing.md,
};

const webTitleStyle: CSSProperties = {
  margin: 0,
  fontSize: designTokens.typography.sizes.lg,
  fontWeight: 600,
  color: designTokens.colors.textPrimary,
};

const webDescriptionStyle: CSSProperties = {
  margin: 0,
  marginTop: designTokens.spacing.xs,
  fontSize: designTokens.typography.sizes.sm,
  color: designTokens.colors.textSecondary,
};

const nativeTitleTextStyle = {
  fontSize: designTokens.typography.sizes.lg,
  fontWeight: 600,
  color: designTokens.colors.textPrimary,
} as const;

const nativeDescriptionTextStyle = {
  marginTop: designTokens.spacing.xs,
  fontSize: designTokens.typography.sizes.sm,
  color: designTokens.colors.textSecondary,
} as const;
