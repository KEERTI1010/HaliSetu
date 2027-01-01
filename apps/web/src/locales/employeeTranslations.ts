import type { Lang } from './translations'

export interface DynamicTranslations {
  employeeNames: Record<string, string>
  roles: Record<string, string>
  wards: Record<string, string>
  addressTokens: Record<string, string>
  locations: Record<string, string>
}

export interface EmployeeTranslations {
  dynamic: DynamicTranslations
  header: {
    brand: string
    employeeBadge: string
    profileAriaLabel: string
    closeProfileAriaLabel: string
    assignedLine: string
    employeeIdLine: string
    assignedWardLine: string
    viewAsLabel: string
    demoProfileNote: string
    languageLabel: string
  }
  nav: {
    ariaLabel: string
    today: string
    scan: string
    visits: string
    more: string
  }
  qr: {
    title: string
    subtitle: string
    download: string
    print: string
  }
  enums: {
    priorityHigh: string
    priorityMedium: string
    priorityRoutine: string
    statusPending: string
    statusInProgress: string
    statusCompleted: string
  }
  summaryCards: {
    totalAssigned: string
    pendingVisits: string
    completedVisits: string
    highPriorityVisits: string
  }
  collector: {
    todayTitle: string
    todaySub: string
    searchLabel: string
    searchPlaceholder: string
    priorityLabel: string
    allPriorities: string
    visitStatusLabel: string
    allStatuses: string
    showingCount: string
    noMatchesTitle: string
    noMatchesHint: string
    clearFilters: string
  }
  supervisor: {
    overviewTitle: string
    overviewSub: string
    accessTitle: string
    accessText: string
    collectorActivityTitle: string
    statTotal: string
    statPending: string
    statCompleted: string
    statHighPriority: string
    assignmentsTitle: string
    assignedTo: string
  }
  propertyDetails: {
    title: string
    owner: string
    address: string
    ward: string
    propertyType: string
    area: string
    areaUnit: string
    location: string
    taxSummaryTitle: string
    assessed: string
    paid: string
    outstanding: string
    dueDate: string
    close: string
    recordVisitComingSoon: string
    assignedToWard: string
    closeAria: string
  }
  detailNotes: {
    collector: string
    supervisor: string
  }
  scan: {
    backToToday: string
    title: string
    subtitle: string
    authNote: string
    cameraOffTitle: string
    cameraOffSub: string
    startCamera: string
    stopScanning: string
    startingNote: string
    alignHint: string
    manualTitle: string
    manualLabel: string
    manualPlaceholder: string
    findProperty: string
    demoIdsNote: string
    checking: string
    invalidTitle: string
    tryAgain: string
    emptyIdMessage: string
    invalidIdMessage: string
    propertyNotFoundMessage: string
    noTeamAssignmentTitle: string
    noTeamAssignmentMessage: string
    accessDeniedTitle: string
    accessDeniedOther: string
    accessDeniedNotAssigned: string
    cameraPermissionDenied: string
    noCameraMessage: string
    cameraInUseMessage: string
    insecureConnectionMessage: string
    cameraStartFailedMessage: string
    cameraUnavailableMessage: string
  }
  sync: {
    onlineLabel: string
    offlineLabel: string
    lastSyncedPrefix: string
    simulateOffline: string
    simulateOnline: string
    note: string
    lastSynced: string
    justNow: string
  }
  comingSoon: {
    badge: string
    backToToday: string
    visitHistoryTitle: string
    visitHistoryDescription: string
    moreTitle: string
    moreDescription: string
  }
  propertyTypes: {
    residential: string
    commercial: string
  }
}

export const employeeTranslations: Record<Lang, EmployeeTranslations> = {
  en: {
    header: {
      brand: 'HalliSetu',
      employeeBadge: 'Employee',
      profileAriaLabel: 'Employee profile',
      closeProfileAriaLabel: 'Close profile',
      assignedLine: 'Assigned: {ward}',
      employeeIdLine: 'Employee ID: {id} (demo)',
      assignedWardLine: 'Assigned ward: {ward}',
      viewAsLabel: 'View as (demo)',
      demoProfileNote:
        'Demo profile — there is no real login in this prototype. Use the "View as" switcher below to preview the Bill Collector and Supervisor screens.',
      languageLabel: 'Language',
    },
    dynamic: {
      employeeNames: {
        'Suresh Kumar': 'Suresh Kumar',
        'Priya Shetty': 'Priya Shetty',
        'Manjunath R.': 'Manjunath R.',
        'Ramesh Gowda': 'Ramesh Gowda',
        'Lakshmi Devi': 'Lakshmi Devi',
        'Kavitha Reddy': 'Kavitha Reddy',
        'Mohammed Farooq': 'Mohammed Farooq',
        'Anand Rao': 'Anand Rao',
        'Sunita Bai': 'Sunita Bai',
        'Deepa Nair': 'Deepa Nair',
        'Vijay Kumar': 'Vijay Kumar',
        'Gopal Patil': 'Gopal Patil',
      },
      roles: {
        'Bill Collector': 'Bill Collector',
        'Supervisor': 'Supervisor',
      },
      wards: {
        'Ward 1': 'Ward 1',
        'Ward 2': 'Ward 2',
        'Ward 3': 'Ward 3',
        'All wards (Demo Halli)': 'All wards (Demo Halli)',
      },
      addressTokens: {
        House: 'House',
        'Main Road': 'Main Road',
        'Cross Road': 'Cross Road',
        'Market Street': 'Market Street',
        'Lake View Road': 'Lake View Road',
        'Gandhi Nagar': 'Gandhi Nagar',
        'School Road': 'School Road',
        'Temple Street': 'Temple Street',
        'Station Road': 'Station Road',
      },
      locations: {
        'Demo Halli': 'Demo Halli',
        Bantwal: 'Bantwal',
        'Dakshina Kannada': 'Dakshina Kannada',
      },
    },
    nav: {
      ariaLabel: 'Employee',
      today: 'Today',
      scan: 'Scan',
      visits: 'Visits',
      more: 'More',
    },
    qr: {
      title: 'Property QR Codes',
      subtitle:
        'Each property ID below has a unique QR code. Scan it with the employee scanner, or download/print the codes.',
      download: 'Download PNG',
      print: 'Print',
    },
    enums: {
      priorityHigh: 'High',
      priorityMedium: 'Medium',
      priorityRoutine: 'Routine',
      statusPending: 'Pending',
      statusInProgress: 'In Progress',
      statusCompleted: 'Completed',
    },
    summaryCards: {
      totalAssigned: 'Total assigned',
      pendingVisits: 'Pending visits',
      completedVisits: 'Completed visits',
      highPriorityVisits: 'High-priority visits',
    },
    collector: {
      todayTitle: "Today's visits",
      todaySub: '{name} · {ward} · Demo data · Fictional records',
      searchLabel: 'Search assigned properties',
      searchPlaceholder: 'Property ID, owner or ward',
      priorityLabel: 'Priority',
      allPriorities: 'All priorities',
      visitStatusLabel: 'Visit status',
      allStatuses: 'All statuses',
      showingCount: 'Showing {count} of {total} assigned properties',
      noMatchesTitle: 'No properties match',
      noMatchesHint:
        "Try a different search term, or clear the filters to see all of today's assigned properties.",
      clearFilters: 'Clear search & filters',
    },
    supervisor: {
      overviewTitle: 'Team overview — today',
      overviewSub: 'Supervisor view · Demo data · Fictional records',
      accessTitle: 'Supervisor access (demo)',
      accessText:
        'Manjunath R. heads the Bill Collector team and can open full details for every team-assigned property below. Supervisors cannot modify tax assessments or payment records, and visit outcomes are recorded by the assigned Bill Collector. Front-end demo authorization only — not production security. Select any assignment to open its full details.',
      collectorActivityTitle: 'Collector activity',
      statTotal: 'Assigned',
      statPending: 'Pending',
      statCompleted: 'Completed',
      statHighPriority: 'High priority',
      assignmentsTitle: "Today's assignments",
      assignedTo: 'Assigned to {collector}',
    },
    propertyDetails: {
      title: 'Property details',
      owner: 'Owner',
      address: 'Address',
      ward: 'Ward',
      propertyType: 'Property type',
      area: 'Area',
      areaUnit: 'sq ft',
      location: 'Location',
      taxSummaryTitle: 'Tax summary (FY 2026-27)',
      assessed: 'Assessed',
      paid: 'Paid',
      outstanding: 'Outstanding',
      dueDate: 'Due date',
      close: 'Close',
      closeAria: 'Close property details',
      recordVisitComingSoon: 'Record visit outcome — coming soon',
      assignedToWard: 'Assigned to {collector} · {ward}',
    },
    detailNotes: {
      collector:
        'Demo details panel — recording a visit outcome opens in a later phase. Nothing is saved in this prototype.',
      supervisor:
        'Supervisor review — full details are visible, but tax assessments and payment records cannot be modified here. Visit outcomes are recorded by the assigned Bill Collector.',
    },
    scan: {
      backToToday: 'Back to Today',
      title: 'Scan property QR',
      subtitle: 'Point the camera at a property QR code, or type the Property ID below.',
      authNote:
        'Demo authorization only: Bill Collectors can open only their own assigned properties; the Supervisor can open any team-assigned property. This is not production security.',
      cameraOffTitle: 'Camera is off',
      cameraOffSub: 'Camera permission is requested only when you start scanning.',
      startCamera: 'Start camera scan',
      stopScanning: 'Stop scanning',
      startingNote: 'Starting camera… allow access if your browser asks.',
      alignHint:
        'Align a HalliSetu Property ID QR code (for example HS-DEMO-1001) inside the frame.',
      manualTitle: 'Enter Property ID manually',
      manualLabel: 'Property ID',
      manualPlaceholder: 'e.g. HS-DEMO-1001',
      findProperty: 'Find Property',
      demoIdsNote:
        'Demo IDs: HS-DEMO-1001 to HS-DEMO-1008. Access depends on the demo role selected in the header.',
      checking: 'Checking property…',
      invalidTitle: 'Invalid Property ID',
      tryAgain: 'Try again',
      emptyIdMessage: 'Please enter a Property ID.',
      invalidIdMessage:
        '"{value}" is not a valid Property ID. A HalliSetu QR code contains only a Property ID such as HS-DEMO-1001 — URLs and other content are not accepted.',
      propertyNotFoundMessage:
        'Property {id} does not exist in Demo Halli records. Check the QR code or ID and try again.',
      noTeamAssignmentTitle: 'No Team Assignment',
      noTeamAssignmentMessage:
        'Property {id} exists, but it is not assigned to any Bill Collector on your team, so it is outside your supervised assignments. Supervisors can open only team-assigned properties. (Demo authorization — not production security.)',
      accessDeniedTitle: 'Access Denied',
      accessDeniedOther:
        'Property {id} is assigned to another employee, so its details are hidden. Bill Collectors can open only their own assigned properties. (Demo authorization — not production security.)',
      accessDeniedNotAssigned:
        'Property {id} is not assigned to you, so its details are hidden. Bill Collectors can open only their own assigned properties. (Demo authorization — not production security.)',
      cameraPermissionDenied:
        'Camera permission was denied. Allow camera access in your browser settings, then tap "Start camera scan" again.',
      noCameraMessage:
        'No camera was found on this device. You can still enter a Property ID manually below.',
      cameraInUseMessage:
        'The camera is already in use by another app. Close that app and try again, or enter a Property ID manually below.',
      insecureConnectionMessage:
        'Camera access needs a secure connection (HTTPS or localhost) in a supported browser. You can still enter a Property ID manually below.',
      cameraStartFailedMessage:
        'The camera could not be started. Check camera permission and try again, or enter a Property ID manually below.',
      cameraUnavailableMessage:
        'Camera access is not available in this browser, or needs a secure connection (HTTPS or localhost). You can still enter a Property ID manually below.',
    },
    sync: {
      onlineLabel: 'Online (simulated)',
      offlineLabel: 'Offline (demo)',
      lastSyncedPrefix: 'Last synced: ',
      simulateOffline: 'Simulate offline',
      simulateOnline: 'Simulate online',
      note: 'Demo only — offline sync is not implemented in this prototype yet.',
      lastSynced: 'Today, 8:30 AM',
      justNow: 'just now (simulated)',
    },
    comingSoon: {
      badge: 'Coming soon',
      backToToday: 'Back to Today',
      visitHistoryTitle: 'Visit history',
      visitHistoryDescription:
        'See completed visits and outcomes from previous days here. Visit recording opens in a later phase.',
      moreTitle: 'More',
      moreDescription:
        'Profile settings, sync options and other employee tools will appear here in a later phase.',
    },
    propertyTypes: {
      residential: 'Residential',
      commercial: 'Commercial',
    },
  },
  kn: {
    header: {
      brand: 'HalliSetu',
      employeeBadge: 'ಸಿಬ್ಬಂದಿ',
      profileAriaLabel: 'ಸಿಬ್ಬಂದಿರ ಪ್ರೋಫೈಲ್',
      closeProfileAriaLabel: 'ಪ್ರೋಫೈಲ್ ಮುಚ್ಚಿ',
      assignedLine: 'ನಿಯೋಜಿತ: {ward}',
      employeeIdLine: 'ಸಿಬ್ಬಂದಿ ID: {id} (ಡೆಮೊ)',
      assignedWardLine: 'ನಿಯೋಜಿತ ವಾರ್ಡ್: {ward}',
      viewAsLabel: 'ವೀಕ್ಷಿಸಿ (ಡೆಮೊ)',
      demoProfileNote:
        'ಈ ಪ್ರಯೋಗದಲ್ಲಿ ನಿಜವಾದ ಲಾಗಿನ್ ಇಲ್ಲ; ಕೆಳಗಿನ "View as" ಬದಲಾವಣೆಯನ್ನು ಬಳಸಿ ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ ಮತ್ತು ಸಂಪಾಲಕರ ಪರಿಶೀಲನೆಗಳನ್ನು ನೋಡಿ.',
      languageLabel: 'ಭಾಷೆ',
    },
    dynamic: {
      employeeNames: {
        'Suresh Kumar': 'ಸುರೇಷ್ ಕುಮಾರ್',
        'Priya Shetty': 'ಪ್ರಿಯಾ ಶೆಟ್ಟಿ',
        'Manjunath R.': 'ಮಂಜುನಾಥ್ R.',
        'Ramesh Gowda': 'ರಮೇಷ್ ಗೌಡ',
        'Lakshmi Devi': 'ಲಕ್ಷ್ಮಿ ದೇವಿ',
        'Kavitha Reddy': 'ಕವಿತಾ ರೆಡ್ಡಿ',
        'Mohammed Farooq': 'ಮೊಹಮ್ಮದ್ ಫಾರೋಕ್',
        'Anand Rao': 'ಆನಂದ್ ರಾಓ',
        'Sunita Bai': 'ಸುನಿತಾ ಬಾಯ್',
        'Deepa Nair': 'ದೀಪಾ ನಾಯರ್',
        'Vijay Kumar': 'ವಿಜಯ್ ಕುಮಾರ್',
        'Gopal Patil': 'ಗೋಪಾಲ್ ಪಟೀಲ್',
      },
      roles: {
        'Bill Collector': 'ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್',
        'Supervisor': 'ಸಂಪಾಲಕ',
      },
      wards: {
        'Ward 1': 'ವಾರ್ಡ್ 1',
        'Ward 2': 'ವಾರ್ಡ್ 2',
        'Ward 3': 'ವಾರ್ಡ್ 3',
        'All wards (Demo Halli)': 'ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳು (ಡೆಮೊ ಹಲ್ಲಿ)',
      },
      addressTokens: {
        House: 'ಮನೆ',
        'Main Road': 'ಮುಖ ರಸ್ತೆ',
        'Cross Road': 'ಕ್ರಾಸ್ ರಸ್ತೆ',
        'Market Street': 'ಮಾರ್ಕೆಟ್ ರಸ್ತೆ',
        'Lake View Road': 'ಲೇಕ್ ವ್ಯೂ ರಸ್ತೆ',
        'Gandhi Nagar': 'ಗಾಂಧಿ ನಗರ',
        'School Road': 'ಶಾಲಾ ರಸ್ತೆ',
        'Temple Street': 'ದೇವಾಲಯ ರಸ್ತೆ',
        'Station Road': 'ಸ್ಟೇಷನ್ ರಸ್ತೆ',
      },
      locations: {
        'Demo Halli': 'ಡೆಮೊ ಹಲ್ಲಿ',
        Bantwal: 'ಬಂತ್ವಾಲ್',
        'Dakshina Kannada': 'ದಕ್ಷಿಣ ಕನ್ನಡ',
      },
    },
    nav: {
      ariaLabel: 'ಸಿಬ್ಬಂದಿ',
      today: 'ಇಂದು',
      scan: 'ಸ್ಕ್ಯಾನ್',
      visits: 'ಭೇಟಿಗಳು',
      more: 'ಹೆಚ್ಚು',
    },
    qr: {
      title: 'ಆಸ್ತಿ QR ಕೋಡ್‌ಗಳು',
      subtitle:
        'ಕೆಳಗಿನ ಪ್ರತಿಯೊಂದು ಆಸ್ತಿ ID ಗೆ ಒಂದು ಪ್ರತ್ಯೇಕ QR ಕೋಡ್ ಇದೆ. ಸಿಬ್ಬಂದಿ ಸ್ಕ್ಯಾನರ್‌ಗೆ ಇಡಿ, ಅಥವಾ ಡೌನ್‌ಲೋಡ್/ಪ್ರಿನ್ಟ್ ಮಾಡಿ.',
      download: 'PNG ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      print: 'ಪ್ರಿನ್ಟ್ ಮಾಡಿ',
    },
    enums: {
      priorityHigh: 'ಅಧಿಕ',
      priorityMedium: 'ಮಧ್ಯಮ',
      priorityRoutine: 'ಸಾಮಾನ್ಯ',
      statusPending: 'ಬಾಕಿ ಇರುವ',
      statusInProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      statusCompleted: 'ಪೂರ್ಣಗೊಂಡ',
    },
    summaryCards: {
      totalAssigned: 'ಒಟ್ಟು ನಿಯೋಜಿತ',
      pendingVisits: 'ಬಾಕಿ ಇರುವ ಭೇಟಿಗಳು',
      completedVisits: 'ಪೂರ್ಣಗೊಂಡ ಭೇಟಿಗಳು',
      highPriorityVisits: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆಯ ಭೇಟಿಗಳು',
    },
    collector: {
      todayTitle: 'ಇಂದು ನಡೆಯುವ ಭೇಟಿಗಳು',
      todaySub: '{name} · {ward} · ಡೆಮೊ ಡೇಟಾ · ಕಾಲ್ಪನಿಕ ದಾಖಲೆಗಳು',
      searchLabel: 'ನಿಯೋಜಿತ ಆಸ್ತಿಗಳನ್ನು ಹುಡುಕಿ',
      searchPlaceholder: 'ಆಸ್ತಿ ID, ಮಾಲೀಕರ ಅಥವಾ ವಾರ್ಡ್',
      priorityLabel: 'ಆದ್ಯತೆ',
      allPriorities: 'ಎಲ್ಲಾ ಆದ್ಯತೆಗಳು',
      visitStatusLabel: 'ಭೇಟಿ ಸ್ಥಿತಿ',
      allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
      showingCount: '{count} ರಲ್ಲಿ {total} ಆಸ್ತಿಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
      noMatchesTitle: 'ಹೊಂದಿಕೆಯಾಗುವ ಆಸ್ತಿಗಳು ಇಲ್ಲ',
      noMatchesHint:
        'ಬೇರೆ ಹುಡುಕಾಟ ಪದ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಎಲ್ಲಾ ಇಂದು ನಿಯೋಜಿತ ಆಸ್ತಿಗಳನ್ನು ನೋಡಲು ಫಿಲ್ಟರ್ ಅವಲಂಬಿಸಿ.',
      clearFilters: 'ಹುಡುಕಾಟ ಮತ್ತು ಫಿಲ್ಟರ್ ತೆಗೆದುಹಾಕಿ',
    },
    supervisor: {
      overviewTitle: 'ತಂಡ ಸಾರಾಂಶ — ಇಂದು',
      overviewSub: 'ಸಂಪಾಲಕ ದೃಶ್ಯ · ಡೆಮೊ ಡೇಟಾ · ಕಾಲ್ಪನಿಕ ದಾಖಲೆಗಳು',
      accessTitle: 'ಸಂಪಾಲಕ ಪ್ರವೇಶ (ಡೆಮೊ)',
      accessText:
        'ಮಂಜುನಾಥ್ R. ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ ತಂಡವನ್ನು ನಡೆಸುತ್ತಾರೆ ಮತ್ತು ಕೆಳಗಿನ ಪ್ರತಿ ತಂಡದ ಆಸ್ತಿಯ ಸಂಪೂರ್ಣ ವಿವರಗಳನ್ನು ತೆರೆಯಬಹುದು. ಸಂಪಾಲಕರು ತೆರಿಗೆ ಮೌಲ್ಯಗಳು ಮತ್ತು ಪಾವತಿ ದಾಖಲೆಗಳನ್ನು ಸಂಪಾಲಿಸಲಾರು, ಮತ್ತು ಭೇಟಿ ಫಲಿತಾಂಶಗಳನ್ನು ನಿಯೋಜಿತ ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ ದಾಖಲಿಸುತ್ತಾರೆ. ಫ್ರಂಟ್‌ಎಂಡ್ ಡೆಮೊ ಅನುಮೋದನೆ ಮಾತ್ರ — ಇದು ಉತ್ತಮ ಸುರಕ್ಷೆ ಅಲ್ಲ. ಯಾವುದೇ ನಿಯೋಜನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಅದರ ಸಂಪೂರ್ಣ ವಿವರಗಳನ್ನು ತೆರೆಯಿರಿ.',
      collectorActivityTitle: 'ಕಲೆಕ್ಟರ್ ಚಟುವಟಿಕೆ',
      statTotal: 'ನಿಯೋಜಿತ',
      statPending: 'ಬಾಕಿ ಇರುವ',
      statCompleted: 'ಪೂರ್ಣಗೊಂಡ',
      statHighPriority: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ',
      assignmentsTitle: 'ಇಂದು ನಿಯೋಜನೆಗಳು',
      assignedTo: '{collector} ಗೆ ನಿಯೋಜಿತ',
    },
    propertyDetails: {
      title: 'ಆಸ್ತಿ ವಿವರಗಳು',
      owner: 'ಮಾಲೀಕರು',
      address: 'ವಿಳಾಸ',
      ward: 'ವಾರ್ಡ್',
      propertyType: 'ಆಸ್ತಿ ಪ್ರಕಾರ',
      area: 'ವಿಸ್ತೀರ್ಣ',
      areaUnit: 'ಚ.ಅಡಿ',
      location: 'ಸ್ಥಳ',
      taxSummaryTitle: 'ತೆರಿಗೆ ಸಾರಾಂಶ (ಹಣಕಾಸು ವರ್ಷ 2026-27)',
      assessed: 'ಅಂಚನೀಯ',
      paid: 'ಪಾವತಿಸಲಾಗಿದೆ',
      outstanding: 'ಬಾಕಿ',
      dueDate: 'ಅಂತಿಮ ದಿನಾಂಕ',
      close: 'ಮುಚ್ಚಿ',
      closeAria: 'ವಿವರಗಳ ಮುಚ್ಚಿ',
      recordVisitComingSoon: 'ಭೇಟಿ ಫಲಿತಾಂಶ ದಾಖಲಿಸಿ — ಭವಿಷ್ಯದ ಹಂತದಲ್ಲಿ',
      assignedToWard: '{collector} ಗೆ ಸಂಬಂಧಿಸಿದ್ದುತ್ತ {ward}',
    },
    detailNotes: {
      collector:
        'ಡೆಮೊ ವಿವರಣಾ ಪಟ್ಟಿ — ಭೇಟಿ ಫಲಿತಾಂಶವನ್ನು ದಾಖಲಿಸುವ ಕ್ರಿಯೆ ಭವಿಷ್ಯದ ಹಂತದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. ಈ ಪ್ರಯೋಗದಲ್ಲಿ ಯಾವಲ್ಲೂ ಉಳಿಯುತ್ತಿಲ್ಲ.',
      supervisor:
        'ಸಂಪಾಲಕ ಪರಿಶೀಲನೆ — ಸಂಪೂರ್ಣ ವಿವರಗಳು ಕಾಣುತ್ತವೆ, ಆದರೆ ತೆರಿಗೆ ಮೌಲ್ಯಗಳು ಮತ್ತು ಪಾವತಿ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಸಂಪಾಲಿಸಲಾರು. ಭೇಟಿ ಫಲಿತಾಂಶಗಳನ್ನು ನಿಯೋಜಿತ ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ ದಾಖಲಿಸುತ್ತಾರೆ.',
    },
    scan: {
      backToToday: 'ಇಂದು ನಡೆಯಲು ಹಿಂದೆ',
      title: 'ಆಸ್ತಿ QR ಸ್ಕ್ಯಾನ್',
      subtitle: 'ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಆಸ್ತಿ QR ಕೋಡ್ ಇಡಿ, ಅಥವಾ ಕೆಳಗಿನಲ್ಲಿ ಆಸ್ತಿ ID ಬರೆಯಿರಿ.',
      authNote:
        'ಡೆಮೊ ಅನುಮೋದನೆ ಮಾತ್ರ: ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ಗಳು ತಮ್ಮ ನಿಯೋಜಿತ ಆಸ್ತಿಗಳನ್ನು ಮಾತ್ರ ತೆರೆಯಬಹುದು; ಸಂಪಾಲಕರು ಯಾವುದೇ ತಂಡದ ಆಸ್ತಿಗಳನ್ನು ತೆರೆಯಬಹುದು. ಇದು ಉತ್ತಮ ಸುರಕ್ಷೆ ಅಲ್ಲ.',
      cameraOffTitle: 'ಕ್ಯಾಮೆರಾ ಆಗಿಲ್ಲ',
      cameraOffSub: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನೀಡಲಾಗುವುದು ನಿಮ್ಮುಂಟಲೇ ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿದಾಗ ಮಾತ್ರ.',
      startCamera: 'ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ',
      stopScanning: 'ಸ್ಕ್ಯಾನ್ ನಿಲ್ಲಿಸಿ',
      startingNote: 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ… ನಿಮ್ಮ ಬ್ರೌಸರ್ ಅನುಮತಿ ಕೇಳಿದರೆ ದಯವಿಟ್ಟು ಅನುಮತಿ ನೀಡಿ.',
      alignHint:
        'ಫ್ರೇಮ್ ಒಳಗೆ ಹಲವು ಆಸ್ತಿ ID QR ಕೋಡ್ ಇಟ್ಟಿ (ಉದಾಹರಣೆಗೆ HS-DEMO-1001) ಹೊಂದಿಸಿ.',
      manualTitle: 'ಆಸ್ತಿ ID ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ',
      manualLabel: 'ಆಸ್ತಿ ID',
      manualPlaceholder: 'ಉದಾಹರಣೆ. HS-DEMO-1001',
      findProperty: 'ಆಸ್ತಿ ಹುಡುಕಿ',
      demoIdsNote:
        'ಡೆಮೊ ID ಗಳು: HS-DEMO-1001 ರಿಂದ HS-DEMO-1008. ಅನುಮತಿ ಕೆಳಗಿನ ಹೆಸರು ಆಯ್ಕೆಯ ಪ್ರಯೋಜನವನ್ನು ಅವಲಂಬಿಸುತ್ತದೆ.',
      checking: 'ಆಸ್ತಿ ಪರಿಶೀಲಿಸುವಾಗ…',
      invalidTitle: 'ಅಮಾನ್ಯ ಆಸ್ತಿ ID',
      tryAgain: 'ಪ್ರಯತ್ನಿಸಿ ಮತ್ತೆ',
      emptyIdMessage: 'ದಯವಿಟ್ಟು ಆಸ್ತಿ ID ಬರೆಯಿರಿ.',
      invalidIdMessage:
        '"{value}" ಅಲ್ಲಾ ಮಾನ್ಯ ಆಸ್ತಿ ID ಆಗಿಲ್ಲ. HalliSetu QR ಕೋಡ್ ನಲ್ಲಿ ಕೇವಲ ಆಸ್ತಿ ID ಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ (ಉದಾಹರಣೆಗೆ HS-DEMO-1001); URL ಮತ್ತು ಇತರ ವಿಷಯಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗುವುದಿಲ್ಲ.',
      propertyNotFoundMessage:
        'ಆಸ್ತಿ {id} Demo Halli ದಾಖಲೆಗಳಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. QR ಕೋಡ್ ಅಥವಾ ID ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      noTeamAssignmentTitle: 'ತಂಡದ ನಿಯೋಜನೆ ಇಲ್ಲ',
      noTeamAssignmentMessage:
        'ಆಸ್ತಿ {id} ಇದೆ, ಆದರೆ ಇದು ನಿಮ್ಮ ತಂಡದ ಯಾವುದೇ ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ಗೆ ಸಂಬಂಧಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಸಂಪಾಲಕ ಪರಿಶೀಲನೆಗೆ ಹೊರಗೆ. ಸಂಪಾಲಕರು ಯಾವುದೇ ತಂಡದ ಆಸ್ತಿಗಳನ್ನು ಮಾತ್ರ ತೆರೆಯಬಹುದು. (ಡೆಮೊ ಅನುಮೋದನೆ — ಉತ್ತಮ ಸುರಕ್ಷೆ ಅಲ್ಲ.)',
      accessDeniedTitle: 'ಪ್ರವೇಶ ನಿರೋಧ',
      accessDeniedOther:
        'ಆಸ್ತಿ {id} ಇತರ ಸಿಬ್ಬಂದರಿಗೆ ನಿಯೋಜಿತವಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದರ ವಿವರಗಳನ್ನು ನಿಷೇಧಗೊಳಿಸಲಾಗಿದೆ. ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ಗಳು ತಮ್ಮ ನಿಯೋಜಿತ ಆಸ್ತಿಗಳನ್ನು ಮಾತ್ರ ತೆರೆಯಬಹುದು. (ಡೆಮೊ ಅನುಮೋದನೆ — ಉತ್ತಮ ಸುರಕ್ಷೆ ಅಲ್ಲ.)',
      accessDeniedNotAssigned:
        'ಆಸ್ತಿ {id} ನಿಮ್ಮ ನಿಯೋಜನೆಯಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ವಿವರಗಳನ್ನು ನಿಷೇಧಗೊಳಿಸಲಾಗಿದೆ. ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್ಗಳು ತಮ್ಮ ನಿಯೋಜಿತ ಆಸ್ತಿಗಳನ್ನು ಮಾತ್ರ ತೆರೆಯಬಹುದು. (ಡೆಮೊ ಅನುಮೋದನೆ — ಉತ್ತಮ ಸುರಕ್ಷೆ ಅಲ್ಲ.)',
      cameraPermissionDenied:
        'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿಲಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟಿಂಗ್ಗಳಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶಕ್ಕೆ ಅನುಮತಿ ನೀಡಿ, ನಂತರ "Start camera scan" ಅನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
      noCameraMessage:
        'ಈ ಸಾಧನದಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಕಂಡುಬಂದಿಲ್ಲ. ನೀವು ಕೆಳಗಿನ ಆಸ್ತಿ ID ಅನ್ನು ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ ಪ್ರಯತ್ನಿಸಬಹುದು.',
      cameraInUseMessage:
        'ಕ್ಯಾಮೆರಾ ಇತರ ಯಾವುದೇ ಅಪ್ ದಲ್ಲಿದೆ. ಆ ಅಪ್ ಅನ್ನು ಮುಚ್ಚಿಸಿ, ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಆಸ್ತಿ ID ಅನ್ನು ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ ಪ್ರಯತ್ನಿಸಿ.',
      insecureConnectionMessage:
        'ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶಕ್ಕೆ HTTPS ಅಥವಾ localhost ನ ಸುರಕ್ಷಿತ ಸಂಪರ್ಕ ಅಗತ್ಯ. ನೀವು ಕೆಳಗಿನ ಆಸ್ತಿ ID ಅನ್ನು ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ ಪ್ರಯತ್ನಿಸಬಹುದು.',
      cameraStartFailedMessage:
        'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಕೆಳಗಿನ ಆಸ್ತಿ ID ಅನ್ನು ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ ಪ್ರಯತ್ನಿಸಿ.',
      cameraUnavailableMessage:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶಕ್ಕೆ ಸಾಧ್ಯವಿಲ್ಲ, ಅಥವಾ HTTPS ಅಥವಾ localhost ನ ಸುರಕ್ಷಿತ ಸಂಪರ್ಕ ಅಗತ್ಯ. ನೀವು ಕೆಳಗಿನ ಆಸ್ತಿ ID ಅನ್ನು ಕೋಶಿಯಾಲಿಯಾಗಿ ನಿಂದಿ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    },
    sync: {
      onlineLabel: 'ಆನ್ಲೈನ್ (ಸಿಮ್ಯುಲೇಟೆಡ್)',
      offlineLabel: 'ಆಫ್‌ಲೈನ್ (ಡೆಮೊ)',
      lastSyncedPrefix: 'ಕೊನೆಗೊಂದು ಸಿಂಕ್: ',
      simulateOffline: 'ಆಫ್‌ಲೈನ್ ಮಾಡಿ',
      simulateOnline: 'ಆನ್ಲೈನ್ ಮಾಡಿ',
      note: 'ಡೆಮೊ ಮಾತ್ರ — ಈ ಪ್ರಯೋಗದಲ್ಲಿ ಆಫ್‌ಲೈನ್ ಸಿಂಕ್ ಇನ್ನೂ ಅಳವಡಿಸಲಾಗುವುದಿಲ್ಲ.',
      lastSynced: 'ಇಂದು, 8:30 AM',
      justNow: 'ಈಗ ಸಿಂಕ್ (ಸಿಮ್ಯುಲೇಟೆಡ್)',
    },
    comingSoon: {
      badge: 'ಶೀಘ್ರದಲ್ಲಿ',
      backToToday: 'ಇಂದು ನಡೆಯಲು ಹಿಂದೆ',
      visitHistoryTitle: 'ಭೇಟಿ ಇತಿಹಾಸ',
      visitHistoryDescription:
        'ಹಿಂದಿನ ದಿನಗಳ ಪೂರ್ಣಗೊಂಡ ಭೇಟಿ ಮತ್ತು ಫಲಿತಾಂಶಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ. ಭೇಟಿ ಫಲಿತಾಂಶವನ್ನು ದಾಖಲಿಸುವ ಕ್ರಿಯೆ ಭವಿಷ್ಯದ ಹಂತದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.',
      moreTitle: 'ಹೆಚ್ಚು',
      moreDescription:
        'ಪ್ರೋಫೈಲ್ ಸಂಯೋಜನೆಗಳು, ಸಿಂಕ್ ಆಪ್ಷನ್ಗಳು ಮತ್ತು ಇತರ ಉದ್ಯೋಗ ಸಾಧನಗಳು ಭವಿಷ್ಯದಲ್ಲಿ ಇಲ್ಲಿ ಕಾಣುತ್ತವೆ.',
    },
    propertyTypes: {
      residential: 'ವಸತಿ',
      commercial: 'ವಾಣಿಜ್ಯ',
    },
  },
  hi: {
    header: {
      brand: 'HalliSetu',
      employeeBadge: 'सकर्मक',
      profileAriaLabel: 'सकर्मक प्रोफ़ाइल',
      closeProfileAriaLabel: 'प्रोफ़ाइल बंद करें',
      assignedLine: 'नियुक्त: {ward}',
      employeeIdLine: 'सकर्मक ID: {id} (डेमो)',
      assignedWardLine: 'नियुक्त वार्ड: {ward}',
      viewAsLabel: 'देखें (डेमो)',
      demoProfileNote:
        'डेमो प्रोफ़ाइल — इस प्रोटोटाइप में कोई असली लॉगिन नहीं है। नीचे "View as" स्विचर का उपयोग करके बिल कलेक्टर और सुपरवाइजर स्क्रीन देखें।',
      languageLabel: 'भाषा',
    },
    dynamic: {
      employeeNames: {
        'Suresh Kumar': 'सुर्खे कुमार',
        'Priya Shetty': 'प्रिया शेट्टी',
        'Manjunath R.': 'मंजुनाथ र.',
        'Ramesh Gowda': 'रमेश गोदा',
        'Lakshmi Devi': 'लक्ष्मी देवी',
        'Kavitha Reddy': 'कविता रेड्डी',
        'Mohammed Farooq': 'मोहम्मद फारोक',
        'Anand Rao': 'आनंद राव',
        'Sunita Bai': 'सुनिता बाई',
        'Deepa Nair': 'दीपा नायर',
        'Vijay Kumar': 'विजय कुमार',
        'Gopal Patil': 'गोपाल पटिल',
      },
      roles: {
        'Bill Collector': 'बिल कलेक्टर',
        'Supervisor': 'सुपरवाइजर',
      },
      wards: {
        'Ward 1': 'वार्ड 1',
        'Ward 2': 'वार्ड 2',
        'Ward 3': 'वार्ड 3',
        'All wards (Demo Halli)': 'सभी वार्ड (डेमो हल्ली)',
      },
      addressTokens: {
        House: 'घर',
        'Main Road': 'मुख रोड',
        'Cross Road': 'क्रॉस रोड',
        'Market Street': 'मार्केट स्ट्रीट',
        'Lake View Road': 'लेक व्यू रोड',
        'Gandhi Nagar': 'गांधी नगर',
        'School Road': 'स्कूल रोड',
        'Temple Street': 'मंदिर स्ट्रीट',
        'Station Road': 'स्टेशन रोड',
      },
      locations: {
        'Demo Halli': 'डेमो हल्ली',
        Bantwal: 'बांतवाल',
        'Dakshina Kannada': 'दक्सिना कन्नड़',
      },
    },
    nav: {
      ariaLabel: 'सकर्मक',
      today: 'आज',
      scan: 'स्कैन',
      visits: 'मुलाकात',
      more: 'और',
    },
    qr: {
      title: 'संपत्ति QR कोड',
      subtitle:
        'नीचे की हर संपत्ति ID के लिए एक अद्वितीय QR कोड है। सब्स्टेंट का स्कैनर या डाउनलोड/प्रिंट करें।',
      download: 'PNG डाउनलोड करें',
      print: 'प्रिंट करें',
    },
    enums: {
      priorityHigh: 'उच्च',
      priorityMedium: 'मध्यम',
      priorityRoutine: 'सामान्य',
      statusPending: 'लंबित',
      statusInProgress: 'जूझ रही',
      statusCompleted: 'पूर्ण',
    },
    summaryCards: {
      totalAssigned: 'कुल नियुक्त',
      pendingVisits: 'लंबित यात्राएँ',
      completedVisits: 'पूर्ण यात्राएँ',
      highPriorityVisits: 'उच्च प्राथिकता यात्राएँ',
    },
    collector: {
      todayTitle: 'आज की यात्राएँ',
      todaySub: '{name} · {ward} · डेमो डेटा · काल्पनिक रिकॉर्ड',
      searchLabel: 'नियुक्त संपत्तियों की खोज करें',
      searchPlaceholder: 'संपत्ति ID, मालिक या वार्ड',
      priorityLabel: 'प्राथिकता',
      allPriorities: 'सभी प्राथिकताएँ',
      visitStatusLabel: 'यात्रा स्थिति',
      allStatuses: 'सभी स्थिति',
      showingCount: 'कुल {total} में से {count} नियुक्त संपत्तियाँ दिखाई गई हैं',
      noMatchesTitle: 'कोई संपत्ति मेल नहीं खाती',
      noMatchesHint:
        'एक अलग खोज शब्द आज़माएँ, या सभी आज की नियुक्त संपत्तियों देखने के लिए फ़िल्टर साफ़ करें।',
      clearFilters: 'खोज और फ़िल्टर साफ़ करें',
    },
    supervisor: {
      overviewTitle: 'टीम अवलोकन — आज',
      overviewSub: 'सुपरवाइजर दृश्य · डेमो डेटा · काल्पनिक रिकॉर्ड',
      accessTitle: 'सुपरवाइजर एक्सेस (डेमो)',
      accessText:
        'Manjunath R. बिल कलेक्टर टीम का नेता है और नीचे की हर टीम-नियुक्त संपत्ति का पूरा विवरण खोल सकता है। सुपरवाइजर कर आकलन या भुगतान रिकॉर्ड संशोधित नहीं कर सकते, और यात्रा परिणाम नियुक्त बिल कलेक्टर द्वारा दर्ज होते हैं। फ्रंट-एंड डेमो अनुरोध केवल — यह उत्पादन सुरक्षा नहीं है। किसी भी नियुक्ति का चयन करें ताकि इसका पूरा विवरण खुले।',
      collectorActivityTitle: 'कलेक्टर गतिविधि',
      statTotal: 'नियुक्त',
      statPending: 'लंबित',
      statCompleted: 'पूर्ण',
      statHighPriority: 'उच्च प्राथिकता',
      assignmentsTitle: 'आज की नियुक्तियाँ',
      assignedTo: '{collector} को नियुक्त',
    },
    propertyDetails: {
      title: 'संपत्ति विवरण',
      owner: 'मालिक',
      address: 'पता',
      ward: 'वार्ड',
      propertyType: 'संपत्ति प्रकार',
      area: 'क्षेत्रफल',
      areaUnit: 'च.फु.',
      location: 'स्थान',
      taxSummaryTitle: 'कर सारांश (वित्तीय वर्ष 2026-27)',
      assessed: 'आकलन',
      paid: 'भुगतान हो गया',
      outstanding: 'बकाया',
      dueDate: 'अंतिम तिथि',
      close: 'बंद करें',
      closeAria: 'विवरण बंद करें',
      recordVisitComingSoon: 'यात्रा परिणाम दर्ज करें — एक बाद के चरण में',
      assignedToWard: '{collector} को नियुक्त · {ward}',
    },
    detailNotes: {
      collector:
        'डेमो विवरण पैनल — यात्रा परिणाम दर्ज करना एक बाद के चरण में खुलेगा। इस प्रोटोटाइप में कुछ भी सहेजा जाता नहीं।',
      supervisor:
        'सुपरवाइजर समीक्षा — पूरे विवरण दिखाए जाते हैं, लेकिन कर आकलन या भुगतान रिकॉर्ड यहाँ संशोधित नहीं किए जा सकतें। यात्रा परिणाम नियुक्त बिल कलेक्टर द्वारा दर्ज होते हैं।',
    },
    scan: {
      backToToday: 'आज वापस जाएँ',
      title: 'संपत्ति QR स्कैन',
      subtitle: 'कैमरे पर संपत्ति QR कोड रखें, या नीचे संपत्ति ID लिखें।',
      authNote:
        'डेमो अनुरोध केवल: बिल कलेक्टर केवल अपने नियुक्त संपत्तियों को खोल सकते हैं; सुपरवाइजर किसी भी टीम-नियुक्त संपत्ति को खोल सकता है। यह उत्पादन सुरक्षा नहीं है।',
      cameraOffTitle: 'कैमरा बंद है',
      cameraOffSub: 'कैमरा अनुमति केवल जब आप स्कैन शुरू करें तभी माँगी जाती है।',
      startCamera: 'कैमरा स्कैन शुरू करें',
      stopScanning: 'स्कैन बंद करें',
      startingNote: 'कैमरा शुरू हो रहा है… अगर आपका ब्राउज़र अनुरोध करे तो अनुमति दें।',
      alignHint:
        'फ्रेम के अंदर कोई HalliSetu संपत्ति ID QR कोड रखें (उदाहरण के लिए HS-DEMO-1001)।',
      manualTitle: 'संपत्ति ID मैन्युअल में दर्ज करें',
      manualLabel: 'संपत्ति ID',
      manualPlaceholder: 'उदाहरण. HS-DEMO-1001',
      findProperty: 'संपत्ति खोजें',
      demoIdsNote:
        'डेमो ID: HS-DEMO-1001 से HS-DEMO-1008। अनुमति उस हेडर में चयनित डेमो भूमिका पर निर्भर करती है।',
      checking: 'संपत्ति जाँच रही…',
      invalidTitle: 'अमान्य संपत्ति ID',
      tryAgain: 'फिर प्रयास करें',
      emptyIdMessage: 'कृपया संपत्ति ID दर्ज करें।',
      invalidIdMessage:
        '"{value}" एक मान्य संपत्ति ID नहीं है। HalliSetu QR कोड में केवल संपत्ति ID (जैसे HS-DEMO-1001) ही होती है — URL और अन्य सामग्री स्वीकार नहीं की जातीं।',
      propertyNotFoundMessage:
        'संपत्ति {id} Demo Halli रिकॉर्ड में नहीं मिली। QR कोड या ID जाँचें और फिर प्रयास करें।',
      noTeamAssignmentTitle: 'टीम नियुक्ती नहीं',
      noTeamAssignmentMessage:
        'संपत्ति {id} मिलती है, लेकिन यह आपकी टीम की कोई भी बिल कलेक्टर नियुक्त नहीं है, इसलिए यह आपके सुपरवाइजर पहुँच से बाहर है। सुपरवाइजर केवल टीम-नियुक्त संपत्तियों को खोल सकते हैं। (डेमो अनुरोध — उत्पादन सुरक्षा नहीं।)',
      accessDeniedTitle: 'पहुँच अस्वीकृत',
      accessDeniedOther:
        'संपत्ति {id} दूसरे कर्मचारी को नियुक्त है, इसलिए इसका विवरण छिपा है। बिल कलेक्टर केवल अपने नियुक्त संपत्तियों को खोल सकते हैं। (डेमो अनुरोध — उत्पादन सुरक्षा नहीं।)',
      accessDeniedNotAssigned:
        'संपत्ति {id} आपकी नियुक्ती नहीं है, इसलिए इसका विवरण छिपा है। बिल कलेक्टर केवल अपने नियुक्त संपत्तियों को खोल सकते हैं। (डेमो अनुरोध — उत्पादन सुरक्षा नहीं।)',
      cameraPermissionDenied:
        'कैमरे की अनुमति अस्वीकृत हो गई। कृपया अपने ब्राउज़र सेटिंग में कैमरा एक्सेस की अनुमति दें, फिर "Start camera scan" दोबारा दबाएँ।',
      noCameraMessage:
        'इस डिवाइस पर कोई कैमरा नहीं मिला। आप नीचे संपत्ति ID मैन्युअल में दर्ज करके खोज सकते हैं।',
      cameraInUseMessage:
        'कैमरा किसी अन्य ऐप में उपलब्ध है। उस ऐप को बंद करें और फिर प्रयास करें, या नीचे संपत्ति ID मैन्युअल में दर्ज करके खोज सकते हैं।',
      insecureConnectionMessage:
        'कैमरे एक्सेस के लिए HTTPS या localhost में सुरक्षित संबंध आवश्यक है। आप नीचे संपत्ति ID मैन्युअल में दर्ज करके खोज सकते हैं।',
      cameraStartFailedMessage:
        'कैमरा शुरू नहीं हो सका। कैमरा अनुमति जाँचें और फिर प्रयास करें, या नीचे संपत्ति ID मैन्युअल में दर्ज करके खोज सकते हैं।',
      cameraUnavailableMessage:
        'इस ब्राउज़र में कैमरा एक्सेस उपलब्ध नहीं है, या HTTPS या localhost में सुरक्षित संबंध आवश्यक है। आप नीचे संपत्ति ID मैन्युअल में दर्ज करके खोज सकते हैं।',
    },
    sync: {
      onlineLabel: 'ऑनलाइन (सिम्युलेटेड)',
      offlineLabel: 'ऑफ़लाइन (डेमो)',
      lastSyncedPrefix: 'अंतिम सिंक: ',
      simulateOffline: 'ऑफ़लाइन मसी करें',
      simulateOnline: 'ऑनलाइन मसी करें',
      note: 'डेमो मात्र — यह प्रोटोटाइप में ऑफ़लाइन सिंक अभी लागू नहीं है।',
      lastSynced: 'आज, 8:30 AM',
      justNow: 'अभी सिंक (सिम्युलेटेड)',
    },
    comingSoon: {
      badge: 'जल्द आ रहा है',
      backToToday: 'आज वापस जाएँ',
      visitHistoryTitle: 'यात्रा इतिहास',
      visitHistoryDescription:
        'पिछले दिनों के पूर्ण यात्राएँ और परिणाम यहाँ दिखाएँ। यात्रा परिणाम दर्ज करना एक बाद के चरण में खुलेगा।',
      moreTitle: 'और',
      moreDescription:
        'प्रोफ़ाइल सेटिंग्स, सिंक विकल्प और अन्य कर्मचार सामग्री भविष्य में यहाँ दिखाएँगे।',
    },
    propertyTypes: {
      residential: 'आवासीय',
      commercial: 'व्यावसायिक',
    },
  },
};

// Maps the stored (English) priorityReason strings to EN/KN/HI display strings.
// Stored mock data is unchanged; only the displayed label is translated.
export const priorityReasonTranslations: Record<string, Record<Lang, string>> = {
  'Outstanding ₹2,450 after a part payment of ₹750': {
    en: 'Outstanding ₹2,450 after a part payment of ₹750',
    kn: 'ಭಾಗಗೊಂಡ ಪಾವತಿ 750 ನಂತರ ಬಾಕಿ ಮೊತ್ತ 2,450 ಆಗಿದೆ',
    hi: 'भाग पेमेंट 750 के बाद बकाया राशि 2,450 है',
  },
  'Outstanding ₹1,800 — collect before the 31 Dec 2026 due date': {
    en: 'Outstanding ₹1,800 — collect before the 31 Dec 2026 due date',
    kn: 'ಬಾಕಿ ಮೊತ್ತ 1,800 — 31 ಡಿಸೆಂಬರ್ 2026 ಯ ಅಂತಿಮ ದಿನಾಂಕ ಯೋಚಿಸಿ ಸೇಕರಿಸಿ',
    hi: 'बकाया राशि 1,800 — 31 दिसंबर 2026 की अंतिम तिथि से पहले देय राशि संभालें',
  },
  'Follow-up: balance payment promised by owner': {
    en: 'Follow-up: balance payment promised by owner',
    kn: 'ಪುನರಾವರೋಕಣೆ: ಮಾಲೀಕರು ಬಾಕಿ ಪಾವತಿ ಹಾಕುತ್ತಿರುವುದನ್ನು ನಿರೀಕ್ಷಿಸಿ',
    hi: 'पुनरावलोकन: मालिक ने बकाया राशि प्रतिबद्धता दी',
  },
  'No payment received this year — ₹2,900 outstanding': {
    en: 'No payment received this year — ₹2,900 outstanding',
    kn: 'ಈ ವರ್ಷ ಪಾವತಿ ಬಂದಿಲ್ಲ — ಬಾಕಿ ಮೊತ್ತ 2,900',
    hi: 'इस वर्ष कोई भुगतान नहीं मिला — बकाया राशि 2,900',
  },
  'Part payment received — ₹900 outstanding': {
    en: 'Part payment received — ₹900 outstanding',
    kn: 'ಭಾಗಗೊಂಡ ಪಾವತಿ 900 — ಬಾಕಿ ಮೊತ್ತ 900',
    hi: 'भाग पेमेंट मिला — बकाया राशि 900',
  },
};

export function translateName(name: string, t: EmployeeTranslations): string {
  return t.dynamic.employeeNames[name] ?? name
}

export function translateRole(role: string, t: EmployeeTranslations): string {
  return t.dynamic.roles[role] ?? role
}

export function translateWard(ward: string, t: EmployeeTranslations): string {
  return t.dynamic.wards[ward] ?? ward
}

export function translateAddress(address: string, t: EmployeeTranslations): string {
  let result = address
  for (const [token, translated] of Object.entries(t.dynamic.addressTokens)) {
    if (result.includes(token)) {
      result = result.split(token).join(translated)
    }
  }
  return result
}

export function translateLocation(location: string, t: EmployeeTranslations): string {
  return t.dynamic.locations[location] ?? location
}
