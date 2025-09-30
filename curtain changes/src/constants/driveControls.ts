export const DRIVE_CONTROLS = ['Chainless', 'Smartglide', 'Chain'] as const;

export type DriveControl = typeof DRIVE_CONTROLS[number];
