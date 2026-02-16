export const TEMPLATES = {
    powerOfAttorney: {
        id: 'powerOfAttorney',
        title: "Power of Attorney",
        subtitle: "To Conduct Cases",
        icon: "file-certificate-outline", // MaterialCommunityIcons name
        content: `<h2>POWER OF ATTORNEY TO CONDUCT CASES</h2>
<p>BY THIS POWER OF ATTORNEY I, <strong>[PRINCIPAL NAME]</strong>, <strong>[S/O, D/O, W/O]</strong>, aged <strong>[AGE]</strong> years, being from <strong>[PERMANENT ADDRESS]</strong>, and now residing at <strong>[CURRENT ADDRESS]</strong>, bearing Aadhaar No. <strong>[AADHAAR NO]</strong>, do hereby nominate and appoint my <strong>[RELATIONSHIP]</strong>, <strong>[ATTORNEY NAME]</strong>, aged <strong>[AGE]</strong> years, <strong>[PARENTAGE/SPOUSE]</strong>, residing at <strong>[ADDRESS]</strong>, bearing Aadhaar No. <strong>[AADHAAR NO]</strong>, to be my lawful attorney in my name and on my behalf to do or execute all or any of the following acts or things in connection with the case in <strong>[CASE NUMBER]</strong> pending before the <strong>[COURT NAME]</strong> in which I am one of the petitioner in that case and unable to physically come before the court since I <strong>[REASON FOR ABSENCE]</strong>.</p>

<ol>
<li>To engage or appoint any legal practitioner or advocate to appear for me in the conduct of the case.</li>
<li>To sign, verify and file complaints before the court or police, plaint, written statement, counter claim, affidavit, appeal, execution petitions, etc.</li>
<li>To make and present to the court applications in connection with any proceedings in the suit.</li>
<li>To produce or summon or receive back documentary evidence.</li>
<li>To make and file compromise or a concession and to refer the case to arbitration, mediation and conciliation proceedings.</li>
<li>To deposit and withdraw money for the purpose of any proceeding.</li>
<li>To file final decree application and file application for execution of the decree or order passed in the said case and to sign and verify such application.</li>
<li>To receive any money due to me under such decree or order and to certify payment to the court.</li>
<li>To apply for inspection and pursue documents and records.</li>
<li>To obtain copies of documents and papers.</li>
<li>To give oral statement, evidence or argument note, affidavit in lieu of chief examination before the Court.</li>
<li>Generally to do all other lawful acts necessary for the conduct of the said case.</li>
</ol>

<p>AND I hereby agree that all acts, deeds and things done by my said attorney shall be construed as acts, deeds and things done by me and I undertake to ratify and confirm all and whatsoever that my said attorney shall lawfully do or cause to be done for me by virtue of the power hereby delegated.</p>

<p>In witness hereof I have signed this deed this <strong>[DAY]</strong> day of <strong>[MONTH]</strong>, <strong>[YEAR]</strong>.</p>
<p><br/></p>

<p><strong>Executant:</strong><br/>
_______________________<br/>
<strong>[PRINCIPAL NAME]</strong></p>
<p><br/></p>

<p><strong>(Specimen signature of Attorney Holder):</strong><br/>
_______________________<br/>
<strong>[ATTORNEY NAME]</strong></p>
<p><br/></p>

<p><strong>WITNESSES:</strong></p>`
    },
    notice: {
        id: 'notice',
        title: "Legal Notice",
        subtitle: "cheque bounce",
        icon: "file-alert-outline",
        content: `<p><strong>[ advocate_name ]</strong><br/>
Advocate<br/>
<strong>[advocate_address]</strong><br/>
<strong>[advocate_contact]</strong></p>

<p>Date: <strong>[ notice_date ]</strong></p>

<p>To,<br/>
<strong>[ recipient_name ]</strong>,<br/>
<strong>[ recipient_address ]</strong></p>

<p><strong>Subject: LEGAL NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881</strong></p>

<p>Sir/Madam,</p>

<p>Under instructions from and on behalf of my client <strong>[ client_name ]</strong>, having its address at 
<strong>[ client_address ]</strong>, I hereby issue you the following legal notice:</p>

<ol>
<li>That you had obtained a loan/financial assistance from my client on <strong>[loan_date]</strong> amounting to 
Rs. <strong>[ loan_amount ]</strong>, as per the agreed terms and conditions.</li>
<li>In discharge of your legally enforceable liability, you issued a cheque bearing number 
<strong>[ cheque_number ]</strong> dated <strong>[ cheque_date ]</strong> for Rs. <strong>[ cheque_amount ]</strong> drawn on 
<strong>[ cheque_bank ]</strong> <strong>[ cheque_branch ]</strong>.</li>
<li>My client presented the cheque for encashment through its bank, namely 
<strong>[ presenting_bank ]</strong> on <strong>[ presentation_date ]</strong>.</li>
<li>However, the said cheque was returned dishonoured on <strong>[ dishonour_date ]</strong> with the reason: 
"<strong>[ dishonour_reason ]</strong>", as per the cheque return memo issued by your bank.</li>
<li>By issuing the cheque without maintaining sufficient funds, you have committed an offence 
punishable under Section 138 of the Negotiable Instruments Act, 1881.</li>
<li>I therefore call upon you to make payment of Rs. <strong>[ cheque_amount ]</strong> (Rupees <strong>[ cheque_amount_words ]</strong>) 
within <strong>15 days</strong> from the date of receipt of this notice.</li>
<li>Failure to comply will compel my client to initiate appropriate <strong>criminal proceedings</strong> under 
Section 138 of the NI Act, and also pursue any <strong>civil remedies</strong> available under law, at your sole risk, 
cost, and consequences.</li>
</ol>

<p>This is without prejudice to all other rights and remedies available to my client under law.</p>

<p>Yours faithfully,<br/>
<strong>[ advocate_name ]</strong><br/>
Advocate</p>`
    },
    licenseAgreement: {
        id: 'licenseAgreement',
        title: "License Agreement",
        subtitle: "Property License",
        icon: "license",
        content: `<h2>LICENCE AGREEMENT</h2>
<p>This LICENCE AGREEMENT is made and executed on this <strong>[DAY]</strong> day of <strong>[MONTH/YEAR]</strong>.</p>

<p><strong>BETWEEN</strong></p>

<p><strong>[NAME OF LICENSOR]</strong>, aged about <strong>[AGE]</strong> years, <strong>[RELATIONSHIP S/O, W/O]</strong>, residing at <strong>[ADDRESS]</strong><br/>
(hereinafter referred to as "LICENSOR", which expression shall mean and include his/her heirs, successors, legal representatives, administrators, and assigns)</p>

<p><strong>AND</strong></p>

<p><strong>[NAME OF LICENSEE]</strong>, aged about <strong>[AGE]</strong> years, <strong>[RELATIONSHIP S/O, W/O]</strong>, residing at <strong>[ADDRESS]</strong><br/>
(hereinafter referred to as "LICENSEE", which expression shall mean and include his/her heirs, successors, legal representatives, administrators, and assigns)</p>

<p><strong>WHEREAS:</strong></p>

<p>The Licensor is the lawful owner of the premises bearing Room Numbers <strong>[ROOM NO]</strong>, situated at <strong>[LOCATION ADDRESS]</strong> (hereinafter referred to as "the Licensed Premises").</p>

<p>The Licensee has approached the Licensor with a request to grant a license to occupy the Licensed Premises for residential purposes.</p>

<p>The Licensor has agreed to grant and the Licensee has agreed to take a license to occupy the Licensed Premises on the terms and conditions hereinafter mentioned.</p>

<p><strong>NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:</strong></p>

<ol>
<li><strong>GRANT OF LICENSE:</strong> The Licensor hereby grants to the Licensee a license to occupy the Licensed Premises for a period of <strong>[DURATION IN MONTHS]</strong> months commencing from <strong>[START DATE]</strong> and ending on <strong>[END DATE]</strong>.</li>
<li><strong>LICENSE FEE:</strong> The Licensee shall pay to the Licensor a monthly license fee of Rs. <strong>[AMOUNT]</strong>/- (Rupees <strong>[AMOUNT IN WORDS]</strong> only), payable in advance on or before the 5th day of every English calendar month.</li>
<li><strong>SECURITY DEPOSIT:</strong> The Licensee has paid to the Licensor a sum of Rs. <strong>[AMOUNT]</strong>/- (Rupees <strong>[AMOUNT IN WORDS]</strong> only) as an interest-free refundable security deposit. The same shall be refunded to the Licensee at the time of vacating the Licensed Premises after deducting any dues, damages, or arrears.</li>
<li><strong>USE OF PREMISES:</strong> The Licensee shall use the Licensed Premises strictly for residential purposes only and shall not use the same for any commercial, illegal, or immoral purposes.</li>
<li><strong>MAINTENANCE:</strong> The Licensee shall maintain the Licensed Premises in good condition and shall not make any structural alterations or additions without the prior written consent of the Licensor.</li>
<li><strong>UTILITIES:</strong> The Licensee shall be responsible for payment of electricity, water, and other utility charges during the license period.</li>
<li><strong>RENEWAL:</strong> Upon expiry of this agreement, the license may be renewed by mutual consent of both parties with a <strong>[PERCENTAGE]</strong>% increase in the license fee.</li>
<li><strong>TERMINATION:</strong> Either party may terminate this agreement by giving one (1) month's prior written notice to the other party. In case of breach of any terms by the Licensee, the Licensor reserves the right to terminate this agreement immediately.</li>
<li><strong>PEACEFUL POSSESSION:</strong> The Licensor shall ensure peaceful possession of the Licensed Premises to the Licensee during the license period.</li>
<li><strong>JURISDICTION:</strong> Any disputes arising out of this agreement shall be subject to the jurisdiction of the courts at <strong>[CITY/LOCATION]</strong>.</li>
</ol>

<p>IN WITNESS WHEREOF, the parties have executed this agreement on the date first above written.</p>

<p><strong>LICENSOR(S)</strong><br/><br/>
<strong>[SIGNATURE/NAME]</strong></p>

<p><strong>LICENSEE(S)</strong><br/><br/>
<strong>[SIGNATURE/NAME]</strong></p>

<p><strong>WITNESSES:</strong></p>
<p>1. <strong>[WITNESS NAME & ADDRESS]</strong></p>
<p>2. <strong>[WITNESS NAME & ADDRESS]</strong></p>`
    },
    nda: {
        id: 'nda',
        title: "Non-Disclosure Agreement",
        subtitle: "Confidentiality contract",
        icon: "shield-lock-outline",
        content: `<h2>NON-DISCLOSURE AGREEMENT</h2>
<p>This Non-Disclosure Agreement (the "Agreement") is entered into by and between <strong>[PARTY A]</strong> and <strong>[PARTY B]</strong> as of <strong>[DATE]</strong>.</p>
<p>1. <strong>Confidential Information.</strong> The parties agree to keep confidential all proprietary information disclosed during the term of this Agreement.</p>
<p>2. <strong>Exclusions.</strong> Information in the public domain is not subject to this Agreement.</p>
<p>3. <strong>Term.</strong> The obligations of confidentiality shall survive for a period of <strong>[YEARS]</strong> years.</p>
<p><br/></p>
<p>Agreed and Accepted:</p>
<p>____________________</p>`
    },
    employmentContract: {
        id: 'employmentContract',
        title: "Employment Contract",
        subtitle: "Standard employment terms",
        icon: "briefcase-outline",
        content: `<h2>EMPLOYMENT CONTRACT</h2>
<p>This Employment Contract is made between <strong>[EMPLOYER NAME]</strong> ("Employer") and <strong>[EMPLOYEE NAME]</strong> ("Employee") on <strong>[DATE]</strong>.</p>
<p>1. <strong>Position.</strong> Employee is hired as a <strong>[JOB TITLE]</strong>.</p>
<p>2. <strong>Compensation.</strong> Employer shall pay Employee a salary of <strong>[AMOUNT]</strong> per year.</p>
<p>3. <strong>Probation.</strong> The first <strong>[MONTHS]</strong> months shall be a probationary period.</p>
<p><br/></p>
<p>Employer Signature: ____________________</p>
<p>Employee Signature: ____________________</p>`
    },
    rentalAgreement: {
        id: 'rentalAgreement',
        title: "Rental Agreement",
        subtitle: "Property lease contract",
        icon: "home-city-outline",
        content: `<h2>RENTAL AGREEMENT</h2>
<p>This Rental Agreement is made on <strong>[DATE]</strong> between <strong>[LANDLORD NAME]</strong> ("Landlord") and <strong>[TENANT NAME]</strong> ("Tenant").</p>
<p>1. <strong>Property.</strong> The property is located at <strong>[ADDRESS]</strong>.</p>
<p>2. <strong>Rent.</strong> Tenant agrees to pay rent of <strong>[AMOUNT]</strong> per month due on the 1st of each month.</p>
<p>3. <strong>Term.</strong> The lease begins on <strong>[START DATE]</strong> and ends on <strong>[END DATE]</strong>.</p>
<p><br/></p>
<p>Landlord: ____________________ &nbsp;&nbsp; Tenant: ____________________</p>`
    },
    invoice: {
        id: 'invoice',
        title: "Invoice",
        subtitle: "Bill for services or goods",
        icon: "receipt",
        content: `<h2>INVOICE</h2>
<p><strong>Invoice #:</strong> [NUMBER]</p>
<p><strong>Date:</strong> [DATE]</p>
<p><strong>From:</strong><br/>[YOUR NAME/COMPANY]<br/>[YOUR ADDRESS]</p>
<p><strong>To:</strong><br/>[CLIENT NAME]<br/>[CLIENT ADDRESS]</p>
<hr/>
<p><strong>Description of Services:</strong></p>
<ul>
<li>[SERVICE 1] - [PRICE]</li>
<li>[SERVICE 2] - [PRICE]</li>
</ul>
<p><strong>Total Due: [TOTAL AMOUNT]</strong></p>
<p>Please make payment by [DUE DATE].</p>`
    }
};

export const getTemplateList = () => {
    return Object.values(TEMPLATES);
};

export const getTemplateById = (id) => {
    return TEMPLATES[id];
};
