import { StyleSheet } from 'react-native';
import { Colors, Shadows } from '../constants/colors';
import { BorderRadius, ComponentSpacing, Spacing } from '../constants/spacing';
import { Typography } from '../constants/typography';

export const ComponentStyles = StyleSheet.create({
  // Button Styles - Modern & Clean
  btnPrimary: {
    backgroundColor: Colors.primary[600],
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    ...Shadows.subtle,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnPrimaryText: {
    ...Typography.button,
    color: Colors.white,
  },
  btnPrimaryDisabled: {
    backgroundColor: Colors.secondary[300],
    ...Shadows.card,
  },
  
  btnSecondary: {
    backgroundColor: Colors.white,
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.secondary[200],
    ...Shadows.card,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnSecondaryText: {
    ...Typography.button,
    color: Colors.secondary[700],
  },
  
  btnSecurity: {
    backgroundColor: Colors.security[600],
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    ...Shadows.glowSecurity,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnSecurityText: {
    ...Typography.button,
    color: Colors.white,
  },
  
  btnSuccess: {
    backgroundColor: Colors.success[600],
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    ...Shadows.soft,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnSuccessText: {
    ...Typography.button,
    color: Colors.white,
  },
  
  btnDanger: {
    backgroundColor: Colors.danger[600],
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    ...Shadows.soft,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnDangerText: {
    ...Typography.button,
    color: Colors.white,
  },
  
  btnOrange: {
    backgroundColor: Colors.orange[600],
    paddingVertical: ComponentSpacing.buttonPaddingVertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingHorizontal,
    borderRadius: BorderRadius.xl,
    ...Shadows.medium,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  btnOrangeText: {
    ...Typography.button,
    color: Colors.white,
  },
  
  btnSmall: {
    paddingVertical: ComponentSpacing.buttonPaddingSmall.vertical,
    paddingHorizontal: ComponentSpacing.buttonPaddingSmall.horizontal,
    borderRadius: BorderRadius.lg,
  },
  btnSmallText: {
    ...Typography.buttonSmall,
  },
  
  // Input Styles
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    ...Typography.label,
    color: Colors.secondary[700],
    marginBottom: Spacing.sm,
  },
  inputField: {
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.secondary[200],
    borderRadius: BorderRadius.xl,
    paddingVertical: 16,
    paddingHorizontal: 20,
    ...Typography.input,
    color: Colors.secondary[900],
    ...Shadows.soft,
    height: 56,
    width: '100%',
    fontSize: 16,
    lineHeight: 20,
    textAlignVertical: 'center',
    flex: 1,
  },
  inputFieldFocused: {
    borderColor: Colors.primary[500],
    ...Shadows.glow,
  },
  inputFieldError: {
    borderColor: Colors.danger[500],
  },
  inputErrorText: {
    ...Typography.caption,
    color: Colors.danger[600],
    marginTop: Spacing.xs,
  },
  
  // Card Styles - Modern & Subtle
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: ComponentSpacing.cardPadding,
    ...Shadows.card,
    borderWidth: 1,
    borderColor: Colors.secondary[100],
  },
  cardElevated: {
    ...Shadows.medium,
  },
  cardSecurity: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: ComponentSpacing.cardPadding,
    ...Shadows.soft,
    borderWidth: 1,
    borderColor: Colors.security[200],
    borderLeftWidth: 4,
    borderLeftColor: Colors.security[500],
  },
  cardPrimary: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    padding: ComponentSpacing.cardPadding,
    ...Shadows.soft,
    borderWidth: 1,
    borderColor: Colors.primary[200],
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary[500],
  },
  
  // Badge Styles
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  badgePrimary: {
    backgroundColor: Colors.primary[100],
  },
  badgePrimaryText: {
    color: Colors.primary[800],
  },
  badgeSecurity: {
    backgroundColor: Colors.security[100],
  },
  badgeSecurityText: {
    color: Colors.security[800],
  },
  badgeSuccess: {
    backgroundColor: Colors.success[100],
  },
  badgeSuccessText: {
    color: Colors.success[800],
  },
  badgeWarning: {
    backgroundColor: Colors.warning[100],
  },
  badgeWarningText: {
    color: Colors.warning[800],
  },
  badgeDanger: {
    backgroundColor: Colors.danger[100],
  },
  badgeDangerText: {
    color: Colors.danger[800],
  },
  
  // Status Indicator Styles
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  statusIndicatorText: {
    ...Typography.caption,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  statusOnline: {
    backgroundColor: Colors.success[100],
  },
  statusOnlineText: {
    color: Colors.success[800],
  },
  statusOffline: {
    backgroundColor: Colors.secondary[100],
  },
  statusOfflineText: {
    color: Colors.secondary[600],
  },
  statusWarning: {
    backgroundColor: Colors.warning[100],
  },
  statusWarningText: {
    color: Colors.warning[800],
  },
  
  // Loading Styles
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.security[50],
  },
  loadingSpinner: {
    width: 32,
    height: 32,
    borderWidth: 3,
    borderColor: Colors.secondary[200],
    borderTopColor: Colors.primary[600],
    borderRadius: BorderRadius.full,
  },
  loadingText: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginTop: Spacing.lg,
    fontWeight: '500',
  },
  
  // Header Styles
  header: {
    backgroundColor: Colors.white,
    paddingVertical: Spacing.lg,
    paddingHorizontal: ComponentSpacing.screenPadding,
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary[100],
    ...Shadows.soft,
  },
  headerTitle: {
    ...Typography.h4,
    color: Colors.secondary[900],
    textAlign: 'center',
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.secondary[600],
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  
  // Section Styles
  section: {
    marginBottom: ComponentSpacing.sectionSpacing,
  },
  sectionTitle: {
    ...Typography.h5,
    color: Colors.secondary[900],
    marginBottom: Spacing.lg,
  },
  sectionSubtitle: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginBottom: Spacing.lg,
  },
  
  // Grid Styles
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.sm,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  gridItemFull: {
    width: '100%',
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  
  // List Styles
  listItem: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.soft,
    borderWidth: 1,
    borderColor: Colors.secondary[100],
  },
  listItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  listItemTitle: {
    ...Typography.h6,
    color: Colors.secondary[900],
  },
  listItemSubtitle: {
    ...Typography.body2,
    color: Colors.secondary[600],
  },
  
  // Icon Styles
  icon: {
    fontSize: 24,
  },
  iconSmall: {
    fontSize: 16,
  },
  iconLarge: {
    fontSize: 32,
  },
  iconPrimary: {
    color: Colors.primary[600],
  },
  iconSecurity: {
    color: Colors.security[600],
  },
  iconSuccess: {
    color: Colors.success[600],
  },
  iconWarning: {
    color: Colors.warning[600],
  },
  iconDanger: {
    color: Colors.danger[600],
  },
  iconSecondary: {
    color: Colors.secondary[600],
  },
});
