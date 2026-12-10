export const translations = {
  en: {
    brand: 'SurplusBridge',
    navLabel: 'Main navigation',
    auth: {
      openLabel: 'Log in', signOut: 'Log out', login: 'Log in', signup: 'Create account', authMode: 'Account access',
      loginTitle: 'Welcome back', signupTitle: 'Create your organization account', close: 'Close account dialog',
      role: 'Account type', donor: 'Food provider', charity: 'Charity', orgName: 'Organization name', location: 'Organization location',
      email: 'Email address', password: 'Password', createAccount: 'Create account', working: 'Please wait…',
      confirmEmail: 'Check your email to confirm your account, then log in.', invalidCredentials: 'That email and password do not match.',
      emailAlreadyUsed: 'An account already uses this email address.', genericError: 'We could not complete that request. Check your details and try again.',
      notConfigured: 'Supabase is not connected yet. Add the project URL and publishable key to .env.local to enable account access.'
    },
    controls: { languageLabel: 'Choose language', themeLabel: 'Switch color theme', languages: { en: 'English', ar: 'العربية', fr: 'Français' } },
    nav: { how: 'How it works', why: 'Why we exist', community: 'Browse food', join: 'Preview workspace' },
    hero: {
      eyebrow: 'Good food deserves a next chapter',
      title: 'A little extra can', titleAccent: ' go a long way.',
      description: 'SurplusBridge connects food providers with local charities, helping good food find its way to the people who need it.',
      primary: 'Share surplus food', secondary: 'Browse food',
      note: 'Local connections. Shared care.', bottom: 'A simpler route from surplus to community.'
    },
    art: { label: 'Illustration of surplus food moving from a food provider to a charity', donor: 'Local food partner', donorCaption: 'Surplus, ready to share', charity: 'Community charity', charityCaption: 'Coordinating a pickup', ready: 'READY', tag: 'Good food, going further' },
    intro: {
      eyebrow: 'The idea behind the bridge',
      title: 'Less good food wasted. More support within reach.',
      body: 'Every day, useful food goes unsold while communities face real need. We make it easier for local food providers and charities to coordinate, so surplus can reach a second table.' ,
      link: 'Discover the simple process'
    },
    steps: {
      eyebrow: 'A clear path forward', title: 'Three steps. One shared purpose.',
      description: 'SurplusBridge helps each partner know what comes next, from a food offer to community distribution.',
      items: [
        { title: 'A provider shares', description: 'A restaurant, business, or event lists good food it can make available.' },
        { title: 'A charity coordinates', description: 'A local charity requests the food and arranges pickup directly with the provider.' },
        { title: 'The community benefits', description: 'After receiving the food, the charity shares it with people in its community.' }
      ]
    },
    community: {
      eyebrow: 'For the whole community', title: 'A thoughtful handoff makes a difference.',
      description: 'Charities can share food they have received with community members. People can browse what is available and contact the charity directly to request it.',
      action: 'Explore the community'
    },
    directory: {
      eyebrow: 'Community food', title: 'Food shared by local charities.',
      description: 'Browse food that charities have received and made available to their community.',
      searchLabel: 'Search food or area', searchPlaceholder: 'Try “bread” or “central area”',
      categoryLabel: 'Filter by category', allCategories: 'All categories',
      results: 'community offers', emptyTitle: 'No food found yet', emptyDescription: 'Try another search or category. New community offers will appear here.',
      location: 'Distribution area', expiry: 'Best before', imageAlt: 'Food offer image', sampleBadge: 'Sample listing'
      ,requestFood: 'Request this food', requestTitle: 'Request food from this charity', requestIntro: 'No account is needed. Share a phone number and your area so the charity can follow up.',
      phone: 'Phone number', requestArea: 'Your area or location', sendRequest: 'Send request', requestSent: 'Your request was sent to the charity.',
      previewRequestNotice: 'This is a local preview. The request was not sent to a charity.', requestError: 'The request could not be sent. Check your connection and try again.', noAccount: 'No account required.'
    },
    workspace: {
      eyebrow: 'Local preview', title: 'Offer workspace', description: 'Create and edit sample food offers in this browser.',
      previewNote: 'Preview data is saved only in this browser and is not shared with other devices.',
      addOffer: 'Add an offer', yourOffers: 'Your food offers', edit: 'Edit', cancelOffer: 'Cancel offer',
      available: 'Available', cancelled: 'Cancelled', noOffers: 'No offers yet', noOffersDescription: 'Add a food offer to see it in this workspace.', sample: 'Demo offer',
      donorWorkspace: 'Food provider workspace', charityWorkspace: 'Charity workspace', sourceOffers: 'Provider offers', pickupRequests: 'Pickup requests',
      requestPickup: 'Request pickup', withdrawRequest: 'Withdraw request', acceptRequest: 'Accept', declineRequest: 'Decline',
      pending: 'Pending', accepted: 'Accepted', declined: 'Declined', coordinating: 'Coordinating', received: 'Received', fulfilled: 'Fulfilled', paused: 'Paused', expired: 'Expired',
      requester: 'Requested by', requested: 'Request sent', pickupWindow: 'Pickup window', pickupLocation: 'Pickup address',
      confirmReceipt: 'Confirm receipt', receivedQuantity: 'Quantity received', confirm: 'Confirm received food',
      receiptComplete: 'Receipt confirmed',
      inventory: 'Community inventory', noSourceOffers: 'No provider offers available', noPickupRequests: 'No pickup requests yet',
      noInventory: 'No community food yet', profileMissing: 'The account profile is not available. Run the database setup and log in again.',
      workflowError: 'We could not update this food flow. Check the database setup and try again.', requestError: 'We could not send or withdraw this pickup request.',
      recipientRequests: 'Community requests', noRecipientRequests: 'No community requests yet', markFulfilled: 'Mark fulfilled', contactPhone: 'Phone', requestArea: 'Area'
    },
    form: {
      newTitle: 'Add a food offer', editTitle: 'Edit food offer',
      title: 'Food name', description: 'Description', category: 'Category', quantity: 'Quantity', unit: 'Unit',
      area: 'Area', pickupAddress: 'Pickup address', pickupStart: 'Pickup starts', pickupEnd: 'Pickup ends',
      expiryDate: 'Expiry date', allergens: 'Allergens', storageNotes: 'Storage notes',
      image: 'Food image (optional)', chooseImage: 'Choose image', removeImage: 'Remove image', imagePreview: 'Image preview',
      save: 'Save offer', cancel: 'Cancel', imageTypeError: 'Choose a JPG, PNG, or WebP image.',
      imageSizeError: 'The image must be 5 MB or smaller.', imageProcessError: 'This image could not be processed. Try another image.',
      saveError: 'The offer could not be saved. Check your connection and try again.'
    },
    categories: { produce: 'Produce', bakery: 'Bakery', prepared: 'Prepared meals', dairy: 'Dairy', pantry: 'Pantry' },
    units: { kg: 'kg', portions: 'portions', boxes: 'boxes', bags: 'bags', items: 'items' },
    data: { loading: 'Loading community food…', loadErrorTitle: 'Community food is unavailable', loadError: 'Please check the Supabase setup and database schema, then try again.' },
    samples: {
      community: [
        { id: 'community-produce', title: 'Seasonal produce box', description: 'A selection of fresh seasonal vegetables, ready for local distribution.', category: 'produce', quantity: 12, unit: 'boxes', area: 'Central area', charityName: 'Community Sample Pantry', expiryDate: '2027-01-14' },
        { id: 'community-bakery', title: 'Assorted bakery loaves', description: 'A mix of unsold bread and rolls, packed for collection.', category: 'bakery', quantity: 18, unit: 'items', area: 'Riverside area', charityName: 'Neighbourhood Food Shelf', expiryDate: '2027-01-11' },
        { id: 'community-meals', title: 'Prepared lunch portions', description: 'Sealed portions prepared today and stored chilled.', category: 'prepared', quantity: 10, unit: 'portions', area: 'North area', charityName: 'Community Sample Pantry', expiryDate: '2027-01-10' }
      ],
      donor: [
        { id: 'demo-bakery', title: 'Demo bakery surplus', description: 'Sample offer for previewing the donor workspace.', category: 'bakery', quantity: 14, unit: 'items', area: 'Central area', pickup_address: 'Sample pickup point', pickup_start: '2027-01-10T09:00', pickup_end: '2027-01-10T12:00', expiry_date: '2027-01-10', allergens: 'Wheat', storage_notes: 'Keep covered', status: 'available' },
        { id: 'demo-produce', title: 'Demo seasonal vegetables', description: 'Sample produce offer for local coordination.', category: 'produce', quantity: 8, unit: 'boxes', area: 'Riverside area', pickup_address: 'Sample pickup point', pickup_start: '2027-01-12T10:00', pickup_end: '2027-01-12T13:00', expiry_date: '2027-01-13', allergens: '', storage_notes: 'Store cool', status: 'available' }
      ]
    },
    involved: {
      eyebrow: 'Make the connection', title: 'There is a place for you in the chain.',
      description: 'Have surplus food to share, or help connect it with your community? Start a conversation with us.',
      donor: 'I have food to share', charity: 'I represent a charity'
    },
    footer: { tagline: 'Helping good food find its way.', top: 'Back to top', note: 'A coordination platform for local food sharing.' }
  },
  ar: {
    brand: 'SurplusBridge',
    navLabel: 'التنقل الرئيسي',
    auth: {
      openLabel: 'تسجيل الدخول', signOut: 'تسجيل الخروج', login: 'تسجيل الدخول', signup: 'إنشاء حساب', authMode: 'الوصول إلى الحساب',
      loginTitle: 'مرحبًا بعودتك', signupTitle: 'أنشئ حساب الجهة', close: 'إغلاق نافذة الحساب',
      role: 'نوع الحساب', donor: 'جهة مقدمة للطعام', charity: 'جمعية خيرية', orgName: 'اسم الجهة', location: 'موقع الجهة',
      email: 'البريد الإلكتروني', password: 'كلمة المرور', createAccount: 'إنشاء الحساب', working: 'يرجى الانتظار…',
      confirmEmail: 'تحقق من بريدك لتأكيد الحساب، ثم سجّل الدخول.', invalidCredentials: 'البريد الإلكتروني وكلمة المرور غير متطابقين.',
      emailAlreadyUsed: 'يوجد حساب مسجل بهذا البريد الإلكتروني.', genericError: 'تعذر إكمال الطلب. تحقق من البيانات وحاول مجددًا.',
      notConfigured: 'لم يتم ربط Supabase بعد. أضف رابط المشروع والمفتاح القابل للنشر إلى .env.local لتفعيل الحسابات.'
    },
    controls: { languageLabel: 'اختر اللغة', themeLabel: 'تبديل المظهر', languages: { en: 'الإنجليزية', ar: 'العربية', fr: 'الفرنسية' } },
    nav: { how: 'كيف تعمل المنصة', why: 'لماذا وُجدنا', community: 'تصفح الطعام', join: 'مساحة المعاينة' },
    hero: {
      eyebrow: 'الطعام الجيد يستحق فرصة أخرى',
      title: 'القليل الزائد قد', titleAccent: ' يصنع فرقًا كبيرًا.',
      description: 'تربط SurplusBridge الجهات التي لديها فائض طعام بالجمعيات المحلية، لتصل الأطعمة الجيدة إلى من يحتاجها.',
      primary: 'شارك فائض الطعام', secondary: 'تصفح الطعام',
      note: 'روابط محلية. رعاية مشتركة.', bottom: 'طريق أبسط من الفائض إلى المجتمع.'
    },
    art: { label: 'رسم يوضح انتقال فائض الطعام من جهة مقدمة إلى جمعية', donor: 'شريك غذائي محلي', donorCaption: 'فائض جاهز للمشاركة', charity: 'جمعية مجتمعية', charityCaption: 'تنسيق موعد الاستلام', ready: 'جاهز', tag: 'الطعام الجيد يصل أبعد' },
    intro: {
      eyebrow: 'الفكرة وراء الجسر',
      title: 'هدر أقل للطعام الجيد. ودعم أقرب للمجتمع.',
      body: 'يوميًا، يبقى طعام صالح دون بيع بينما تواجه مجتمعاتنا احتياجًا حقيقيًا. نسهل التنسيق بين الجهات المحلية والجمعيات حتى يصل الفائض إلى مائدة أخرى.',
      link: 'اكتشف خطوات بسيطة'
    },
    steps: {
      eyebrow: 'طريق واضح للمشاركة', title: 'ثلاث خطوات. وهدف واحد مشترك.',
      description: 'تساعد SurplusBridge كل طرف على معرفة الخطوة التالية، من عرض الطعام إلى توزيعه في المجتمع.',
      items: [
        { title: 'الجهة تعرض الفائض', description: 'يعرض مطعم أو شركة أو مناسبة الطعام الجيد المتاح لديها.' },
        { title: 'الجمعية تنسق الاستلام', description: 'تطلب جمعية محلية الطعام وتنسق الاستلام مباشرة مع الجهة.' },
        { title: 'المجتمع يستفيد', description: 'بعد استلام الطعام، تشاركه الجمعية مع أفراد مجتمعها.' }
      ]
    },
    community: {
      eyebrow: 'من أجل المجتمع كله', title: 'تسليم مدروس يصنع فرقًا.',
      description: 'يمكن للجمعيات نشر الطعام الذي استلمته لأفراد المجتمع. يتصفح الناس المتاح ويتواصلون مباشرة مع الجمعية لطلبه.',
      action: 'استكشف المجتمع'
    },
    directory: {
      eyebrow: 'طعام المجتمع', title: 'طعام تشاركه الجمعيات المحلية.',
      description: 'تصفح الطعام الذي استلمته الجمعيات وأتاحته لأفراد مجتمعها.',
      searchLabel: 'ابحث عن الطعام أو المنطقة', searchPlaceholder: 'جرّب "الخبز" أو "المنطقة الوسطى"',
      categoryLabel: 'تصفية حسب الفئة', allCategories: 'كل الفئات',
      results: 'عروض مجتمعية', emptyTitle: 'لا يوجد طعام مطابق الآن', emptyDescription: 'جرّب بحثًا أو فئة أخرى. ستظهر هنا عروض المجتمع الجديدة.',
      location: 'منطقة التوزيع', expiry: 'يفضل استخدامه قبل', imageAlt: 'صورة عرض الطعام', sampleBadge: 'عرض تجريبي'
      ,requestFood: 'اطلب هذا الطعام', requestTitle: 'طلب الطعام من الجمعية', requestIntro: 'لا تحتاج إلى حساب. أرسل رقم هاتفك ومنطقتك لتتمكن الجمعية من المتابعة معك.',
      phone: 'رقم الهاتف', requestArea: 'منطقتك أو موقعك', sendRequest: 'إرسال الطلب', requestSent: 'تم إرسال طلبك إلى الجمعية.',
      previewRequestNotice: 'هذه معاينة محلية. لم يُرسل الطلب إلى جمعية.', requestError: 'تعذر إرسال الطلب. تحقق من الاتصال وحاول مجددًا.', noAccount: 'لا حاجة إلى حساب.'
    },
    workspace: {
      eyebrow: 'معاينة محلية', title: 'مساحة العروض', description: 'أنشئ عروض الطعام التجريبية وعدّلها في هذا المتصفح.',
      previewNote: 'تُحفظ بيانات المعاينة في هذا المتصفح فقط ولا تتم مشاركتها مع أجهزة أخرى.',
      addOffer: 'إضافة عرض', yourOffers: 'عروض الطعام', edit: 'تعديل', cancelOffer: 'إلغاء العرض',
      available: 'متاح', cancelled: 'ملغى', noOffers: 'لا توجد عروض بعد', noOffersDescription: 'أضف عرض طعام ليظهر هنا في مساحة العمل.', sample: 'عرض تجريبي',
      donorWorkspace: 'مساحة الجهة المقدمة للطعام', charityWorkspace: 'مساحة الجمعية', sourceOffers: 'عروض الجهات', pickupRequests: 'طلبات الاستلام',
      requestPickup: 'طلب الاستلام', withdrawRequest: 'سحب الطلب', acceptRequest: 'قبول', declineRequest: 'رفض',
      pending: 'قيد الانتظار', accepted: 'مقبول', declined: 'مرفوض', coordinating: 'قيد التنسيق', received: 'تم الاستلام', fulfilled: 'مكتمل', paused: 'متوقف مؤقتًا', expired: 'منتهي الصلاحية',
      requester: 'طلبت من قبل', requested: 'تم إرسال الطلب', pickupWindow: 'وقت الاستلام', pickupLocation: 'عنوان الاستلام',
      confirmReceipt: 'تأكيد الاستلام', receivedQuantity: 'الكمية المستلمة', confirm: 'تأكيد استلام الطعام',
      receiptComplete: 'تم تأكيد الاستلام',
      inventory: 'مخزون المجتمع', noSourceOffers: 'لا توجد عروض متاحة من الجهات', noPickupRequests: 'لا توجد طلبات استلام بعد',
      noInventory: 'لا يوجد طعام مجتمعي بعد', profileMissing: 'ملف الحساب غير متاح. شغّل إعداد قاعدة البيانات وسجّل الدخول مجددًا.',
      workflowError: 'تعذر تحديث تدفق الطعام. تحقق من إعداد قاعدة البيانات وحاول مجددًا.', requestError: 'تعذر إرسال طلب الاستلام أو سحبه.'
      ,recipientRequests: 'طلبات المجتمع', noRecipientRequests: 'لا توجد طلبات مجتمعية بعد', markFulfilled: 'تحديد كمكتمل', contactPhone: 'الهاتف', requestArea: 'المنطقة'
    },
    form: {
      newTitle: 'إضافة عرض طعام', editTitle: 'تعديل عرض الطعام',
      title: 'اسم الطعام', description: 'الوصف', category: 'الفئة', quantity: 'الكمية', unit: 'الوحدة',
      area: 'المنطقة', pickupAddress: 'عنوان الاستلام', pickupStart: 'بداية الاستلام', pickupEnd: 'نهاية الاستلام',
      expiryDate: 'تاريخ الصلاحية', allergens: 'مسببات الحساسية', storageNotes: 'ملاحظات التخزين',
      image: 'صورة الطعام (اختيارية)', chooseImage: 'اختر صورة', removeImage: 'إزالة الصورة', imagePreview: 'معاينة الصورة',
      save: 'حفظ العرض', cancel: 'إلغاء', imageTypeError: 'اختر صورة JPG أو PNG أو WebP.',
      imageSizeError: 'يجب ألا يتجاوز حجم الصورة 5 ميغابايت.', imageProcessError: 'تعذرت معالجة الصورة. جرّب صورة أخرى.',
      saveError: 'تعذر حفظ العرض. تحقق من الاتصال وحاول مجددًا.'
    },
    categories: { produce: 'خضار وفواكه', bakery: 'مخبوزات', prepared: 'وجبات جاهزة', dairy: 'ألبان', pantry: 'مواد غذائية' },
    units: { kg: 'كغ', portions: 'حصص', boxes: 'صناديق', bags: 'أكياس', items: 'قطع' },
    data: { loading: 'جارٍ تحميل طعام المجتمع…', loadErrorTitle: 'طعام المجتمع غير متاح', loadError: 'تحقق من إعداد Supabase ومخطط قاعدة البيانات، ثم حاول مجددًا.' },
    samples: {
      community: [
        { id: 'community-produce', title: 'صندوق خضار موسمية', description: 'تشكيلة من الخضار الموسمية الطازجة جاهزة للتوزيع المحلي.', category: 'produce', quantity: 12, unit: 'boxes', area: 'المنطقة الوسطى', charityName: 'مخزن المجتمع التجريبي', expiryDate: '2027-01-14' },
        { id: 'community-bakery', title: 'مخبوزات متنوعة', description: 'مزيج من الخبز واللفائف غير المباعة، مجهز للاستلام.', category: 'bakery', quantity: 18, unit: 'items', area: 'منطقة النهر', charityName: 'رف الطعام المجتمعي', expiryDate: '2027-01-11' },
        { id: 'community-meals', title: 'حصص غداء جاهزة', description: 'حصص مغلقة أُعدت اليوم وحُفظت مبردة.', category: 'prepared', quantity: 10, unit: 'portions', area: 'المنطقة الشمالية', charityName: 'مخزن المجتمع التجريبي', expiryDate: '2027-01-10' }
      ],
      donor: [
        { id: 'demo-bakery', title: 'فائض مخبز تجريبي', description: 'عرض تجريبي لمعاينة مساحة الجهة المقدمة.', category: 'bakery', quantity: 14, unit: 'items', area: 'المنطقة الوسطى', pickup_address: 'نقطة استلام تجريبية', pickup_start: '2027-01-10T09:00', pickup_end: '2027-01-10T12:00', expiry_date: '2027-01-10', allergens: 'قمح', storage_notes: 'يحفظ مغطى', status: 'available' },
        { id: 'demo-produce', title: 'خضار موسمية تجريبية', description: 'عرض تجريبي للتنسيق المحلي.', category: 'produce', quantity: 8, unit: 'boxes', area: 'منطقة النهر', pickup_address: 'نقطة استلام تجريبية', pickup_start: '2027-01-12T10:00', pickup_end: '2027-01-12T13:00', expiry_date: '2027-01-13', allergens: '', storage_notes: 'يحفظ في مكان بارد', status: 'available' }
      ]
    },
    involved: {
      eyebrow: 'ابدأ التواصل', title: 'لك مكان في سلسلة المشاركة.',
      description: 'هل لديك فائض طعام، أو ترغب في ربطه بمجتمعك؟ ابدأ حوارًا معنا.',
      donor: 'لدي طعام للمشاركة', charity: 'أمثل جمعية'
    },
    footer: { tagline: 'نساعد الطعام الجيد في الوصول إلى وجهته.', top: 'العودة إلى الأعلى', note: 'منصة تنسيق لمشاركة الطعام محليًا.' }
  },
  fr: {
    brand: 'SurplusBridge',
    navLabel: 'Navigation principale',
    auth: {
      openLabel: 'Connexion', signOut: 'Déconnexion', login: 'Connexion', signup: 'Créer un compte', authMode: 'Accès au compte',
      loginTitle: 'Heureux de vous retrouver', signupTitle: 'Créer le compte de votre organisation', close: 'Fermer la fenêtre du compte',
      role: 'Type de compte', donor: 'Fournisseur alimentaire', charity: 'Association', orgName: 'Nom de l’organisation', location: 'Lieu de l’organisation',
      email: 'Adresse e-mail', password: 'Mot de passe', createAccount: 'Créer le compte', working: 'Veuillez patienter…',
      confirmEmail: 'Consultez votre e-mail pour confirmer le compte, puis connectez-vous.', invalidCredentials: 'Cette adresse e-mail et ce mot de passe ne correspondent pas.',
      emailAlreadyUsed: 'Un compte utilise déjà cette adresse e-mail.', genericError: 'Impossible de traiter la demande. Vérifiez vos informations et réessayez.',
      notConfigured: 'Supabase n’est pas encore connecté. Ajoutez l’URL du projet et la clé publiable dans .env.local pour activer les comptes.'
    },
    controls: { languageLabel: 'Choisir la langue', themeLabel: 'Changer le thème', languages: { en: 'English', ar: 'العربية', fr: 'Français' } },
    nav: { how: 'Comment ça marche', why: 'Notre raison d’être', community: 'Voir les aliments', join: 'Espace aperçu' },
    hero: {
      eyebrow: 'Les bons aliments méritent une suite',
      title: 'Un petit surplus peut', titleAccent: ' faire beaucoup.',
      description: 'SurplusBridge met en relation les fournisseurs de denrées et les associations locales pour aider les bons aliments à parvenir aux personnes qui en ont besoin.',
      primary: 'Partager un surplus', secondary: 'Voir les aliments',
      note: 'Des liens locaux. Une attention partagée.', bottom: 'Un chemin plus simple du surplus à la communauté.'
    },
    art: { label: 'Illustration du transfert de denrées d’un fournisseur vers une association', donor: 'Partenaire alimentaire local', donorCaption: 'Surplus prêt à partager', charity: 'Association locale', charityCaption: 'Retrait en cours de coordination', ready: 'PRÊT', tag: 'Les bons aliments vont plus loin' },
    intro: {
      eyebrow: 'L’idée derrière le pont',
      title: 'Moins de bons aliments gaspillés. Plus de soutien à portée de main.',
      body: 'Chaque jour, des aliments encore bons ne sont pas vendus alors que des communautés en ont besoin. Nous facilitons la coordination entre fournisseurs locaux et associations pour offrir une seconde table aux surplus.',
      link: 'Découvrir les étapes simples'
    },
    steps: {
      eyebrow: 'Un parcours clair', title: 'Trois étapes. Un objectif commun.',
      description: 'SurplusBridge aide chaque partenaire à savoir quoi faire ensuite, de l’offre alimentaire à la distribution locale.',
      items: [
        { title: 'Le fournisseur propose', description: 'Un restaurant, une entreprise ou un événement indique les aliments disponibles.' },
        { title: 'Une association coordonne', description: 'Une association locale demande les aliments et organise le retrait directement avec le fournisseur.' },
        { title: 'La communauté en profite', description: 'Après réception, l’association partage les aliments avec les personnes de sa communauté.' }
      ]
    },
    community: {
      eyebrow: 'Pour toute la communauté', title: 'Un transfert bien pensé peut tout changer.',
      description: 'Les associations peuvent proposer les aliments reçus aux habitants. Chacun peut consulter les disponibilités et contacter directement l’association pour en faire la demande.',
      action: 'Explorer la communauté'
    },
    directory: {
      eyebrow: 'Aliments de la communauté', title: 'Des aliments partagés par les associations locales.',
      description: 'Consultez les aliments reçus par les associations et proposés à leur communauté.',
      searchLabel: 'Rechercher un aliment ou un secteur', searchPlaceholder: 'Essayez « pain » ou « centre »',
      categoryLabel: 'Filtrer par catégorie', allCategories: 'Toutes les catégories',
      results: 'offres communautaires', emptyTitle: 'Aucun aliment trouvé', emptyDescription: 'Essayez une autre recherche ou catégorie. Les nouvelles offres apparaîtront ici.',
      location: 'Zone de distribution', expiry: 'À consommer avant', imageAlt: 'Image de l’offre alimentaire', sampleBadge: 'Annonce exemple'
      ,requestFood: 'Demander ces aliments', requestTitle: 'Demander les aliments à cette association', requestIntro: 'Aucun compte n’est nécessaire. Indiquez un numéro de téléphone et votre secteur pour que l’association puisse vous répondre.',
      phone: 'Numéro de téléphone', requestArea: 'Votre secteur ou adresse', sendRequest: 'Envoyer la demande', requestSent: 'Votre demande a été envoyée à l’association.',
      previewRequestNotice: 'Ceci est un aperçu local. La demande n’a pas été envoyée à une association.', requestError: 'Impossible d’envoyer la demande. Vérifiez votre connexion et réessayez.', noAccount: 'Aucun compte nécessaire.'
    },
    workspace: {
      eyebrow: 'Aperçu local', title: 'Espace des offres', description: 'Créez et modifiez des offres alimentaires exemple dans ce navigateur.',
      previewNote: 'Les données d’aperçu sont enregistrées dans ce navigateur uniquement et ne sont pas partagées.',
      addOffer: 'Ajouter une offre', yourOffers: 'Vos offres alimentaires', edit: 'Modifier', cancelOffer: 'Annuler l’offre',
      available: 'Disponible', cancelled: 'Annulée', noOffers: 'Aucune offre pour le moment', noOffersDescription: 'Ajoutez une offre alimentaire pour la voir apparaître ici.', sample: 'Offre exemple',
      donorWorkspace: 'Espace fournisseur alimentaire', charityWorkspace: 'Espace association', sourceOffers: 'Offres des fournisseurs', pickupRequests: 'Demandes de retrait',
      requestPickup: 'Demander le retrait', withdrawRequest: 'Retirer la demande', acceptRequest: 'Accepter', declineRequest: 'Refuser',
      pending: 'En attente', accepted: 'Acceptée', declined: 'Refusée', coordinating: 'En coordination', received: 'Reçue', fulfilled: 'Terminée', paused: 'Suspendue', expired: 'Expirée',
      requester: 'Demandée par', requested: 'Demande envoyée', pickupWindow: 'Créneau de retrait', pickupLocation: 'Adresse de retrait',
      confirmReceipt: 'Confirmer la réception', receivedQuantity: 'Quantité reçue', confirm: 'Confirmer les aliments reçus',
      receiptComplete: 'Réception confirmée',
      inventory: 'Stock communautaire', noSourceOffers: 'Aucune offre fournisseur disponible', noPickupRequests: 'Aucune demande de retrait pour le moment',
      noInventory: 'Aucun aliment communautaire pour le moment', profileMissing: 'Le profil du compte est indisponible. Exécutez le schéma de base puis reconnectez-vous.',
      workflowError: 'Impossible de mettre à jour le transfert alimentaire. Vérifiez la base de données et réessayez.', requestError: 'Impossible d’envoyer ou de retirer cette demande de retrait.'
      ,recipientRequests: 'Demandes de la communauté', noRecipientRequests: 'Aucune demande communautaire pour le moment', markFulfilled: 'Marquer comme terminée', contactPhone: 'Téléphone', requestArea: 'Secteur'
    },
    form: {
      newTitle: 'Ajouter une offre alimentaire', editTitle: 'Modifier l’offre alimentaire',
      title: 'Nom de l’aliment', description: 'Description', category: 'Catégorie', quantity: 'Quantité', unit: 'Unité',
      area: 'Secteur', pickupAddress: 'Adresse de retrait', pickupStart: 'Début du retrait', pickupEnd: 'Fin du retrait',
      expiryDate: 'Date limite', allergens: 'Allergènes', storageNotes: 'Conseils de conservation',
      image: 'Image de l’aliment (facultative)', chooseImage: 'Choisir une image', removeImage: 'Supprimer l’image', imagePreview: 'Aperçu de l’image',
      save: 'Enregistrer l’offre', cancel: 'Annuler', imageTypeError: 'Choisissez une image JPG, PNG ou WebP.',
      imageSizeError: 'L’image doit faire 5 Mo maximum.', imageProcessError: 'Cette image n’a pas pu être traitée. Essayez-en une autre.',
      saveError: 'Impossible d’enregistrer l’offre. Vérifiez votre connexion et réessayez.'
    },
    categories: { produce: 'Fruits et légumes', bakery: 'Boulangerie', prepared: 'Plats préparés', dairy: 'Produits laitiers', pantry: 'Épicerie' },
    units: { kg: 'kg', portions: 'portions', boxes: 'caisses', bags: 'sacs', items: 'articles' },
    data: { loading: 'Chargement des aliments communautaires…', loadErrorTitle: 'Les aliments communautaires sont indisponibles', loadError: 'Vérifiez la configuration Supabase et le schéma de la base, puis réessayez.' },
    samples: {
      community: [
        { id: 'community-produce', title: 'Panier de légumes de saison', description: 'Une sélection de légumes frais de saison, prête pour une distribution locale.', category: 'produce', quantity: 12, unit: 'boxes', area: 'Secteur central', charityName: 'Garde-manger communautaire exemple', expiryDate: '2027-01-14' },
        { id: 'community-bakery', title: 'Pains variés de boulangerie', description: 'Un mélange de pains et petits pains invendus, préparés pour le retrait.', category: 'bakery', quantity: 18, unit: 'items', area: 'Secteur Riverside', charityName: 'Étagère alimentaire du quartier', expiryDate: '2027-01-11' },
        { id: 'community-meals', title: 'Portions de repas préparés', description: 'Portions scellées préparées aujourd’hui et conservées au frais.', category: 'prepared', quantity: 10, unit: 'portions', area: 'Secteur nord', charityName: 'Garde-manger communautaire exemple', expiryDate: '2027-01-10' }
      ],
      donor: [
        { id: 'demo-bakery', title: 'Surplus de boulangerie exemple', description: 'Offre exemple pour découvrir l’espace fournisseur.', category: 'bakery', quantity: 14, unit: 'items', area: 'Secteur central', pickup_address: 'Point de retrait exemple', pickup_start: '2027-01-10T09:00', pickup_end: '2027-01-10T12:00', expiry_date: '2027-01-10', allergens: 'Blé', storage_notes: 'Garder couvert', status: 'available' },
        { id: 'demo-produce', title: 'Légumes de saison exemple', description: 'Offre exemple pour la coordination locale.', category: 'produce', quantity: 8, unit: 'boxes', area: 'Secteur Riverside', pickup_address: 'Point de retrait exemple', pickup_start: '2027-01-12T10:00', pickup_end: '2027-01-12T13:00', expiry_date: '2027-01-13', allergens: '', storage_notes: 'Garder au frais', status: 'available' }
      ]
    },
    involved: {
      eyebrow: 'Créer le lien', title: 'Vous avez votre place dans cette chaîne.',
      description: 'Vous avez des surplus à partager ou souhaitez les faire connaître à votre communauté ? Parlons-en.',
      donor: 'J’ai des aliments à partager', charity: 'Je représente une association'
    },
    footer: { tagline: 'Les bons aliments trouvent leur chemin.', top: 'Retour en haut', note: 'Une plateforme de coordination du partage alimentaire local.' }
  }
}
