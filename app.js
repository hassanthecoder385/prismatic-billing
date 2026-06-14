/* ============================================================
   PRISMATIC BILLING SYSTEM — app.js
   Poora logic yahan hai. Backend nahi chahiye — data.js se
   seedha data leta hai.
   ============================================================ */

'use strict';

// ── LOGIN ──────────────────────────────────────────────────
const LOGIN_PASSWORD = 'adminbookstore'; // Password yahan change karein
let currentSalesRep  = '';

// ── STATE ──────────────────────────────────────────────────
let billType        = 'shop';
let cart            = [];
let allBooks        = [];
let currentClass    = '';
let currentSchool   = '';
let currentSchoolId = null;

// ── DISCOUNT STATE ─────────────────────────────────────────
// Tokens data.js mein define karein ya yahan directly:
// TOKEN_DB[tokenCode] = true (available), false (used/expired)
let TOKEN_DB = {
  'PRISMATIC-001': true,
  'PRISMATIC-002': true,
  'PRISMATIC-003': true,
  'PRISMATIC-004': true,
  'PRISMATIC-005': true,
  'PRISMATIC-006': true,
  'PRISMATIC-007': true,
  'PRISMATIC-008': true,
  'PRISMATIC-009': true,
  'PRISMATIC-010': true,
  'PRISMATIC-011': true,
  'PRISMATIC-012': true,
  'PRISMATIC-013': true,
  'PRISMATIC-014': true,
  'PRISMATIC-015': true,
  'PRISMATIC-016': true,
  'PRISMATIC-017': true,
  'PRISMATIC-018': true,
  'PRISMATIC-019': true,
  'PRISMATIC-020': true,
  'PRISMATIC-021': true,
  'PRISMATIC-022': true,
  'PRISMATIC-023': true,
  'PRISMATIC-024': true,
  'PRISMATIC-025': true,
  'PRISMATIC-026': true,
  'PRISMATIC-027': true,
  'PRISMATIC-028': true,
  'PRISMATIC-029': true,
  'PRISMATIC-030': true,
  'PRISMATIC-031': true,
  'PRISMATIC-032': true,
  'PRISMATIC-033': true,
  'PRISMATIC-034': true,
  'PRISMATIC-035': true,
  'PRISMATIC-036': true,
  'PRISMATIC-037': true,
  'PRISMATIC-038': true,
  'PRISMATIC-039': true,
  'PRISMATIC-040': true,
  'PRISMATIC-041': true,
  'PRISMATIC-042': true,
  'PRISMATIC-043': true,
  'PRISMATIC-044': true,
  'PRISMATIC-045': true,
  'PRISMATIC-046': true,
  'PRISMATIC-047': true,
  'PRISMATIC-048': true,
  'PRISMATIC-049': true,
  'PRISMATIC-050': true,
  'PRISMATIC-051': true,
  'PRISMATIC-052': true,
  'PRISMATIC-053': true,
  'PRISMATIC-054': true,
  'PRISMATIC-055': true,
  'PRISMATIC-056': true,
  'PRISMATIC-057': true,
  'PRISMATIC-058': true,
  'PRISMATIC-059': true,
  'PRISMATIC-060': true,
  'PRISMATIC-061': true,
  'PRISMATIC-062': true,
  'PRISMATIC-063': true,
  'PRISMATIC-064': true,
  'PRISMATIC-065': true,
  'PRISMATIC-066': true,
  'PRISMATIC-067': true,
  'PRISMATIC-068': true,
  'PRISMATIC-069': true,
  'PRISMATIC-070': true,
  'PRISMATIC-071': true,
  'PRISMATIC-072': true,
  'PRISMATIC-073': true,
  'PRISMATIC-074': true,
  'PRISMATIC-075': true,
  'PRISMATIC-076': true,
  'PRISMATIC-077': true,
  'PRISMATIC-078': true,
  'PRISMATIC-079': true,
  'PRISMATIC-080': true,
  'PRISMATIC-081': true,
  'PRISMATIC-082': true,
  'PRISMATIC-083': true,
  'PRISMATIC-084': true,
  'PRISMATIC-085': true,
  'PRISMATIC-086': true,
  'PRISMATIC-087': true,
  'PRISMATIC-088': true,
  'PRISMATIC-089': true,
  'PRISMATIC-090': true,
  'PRISMATIC-091': true,
  'PRISMATIC-092': true,
  'PRISMATIC-093': true,
  'PRISMATIC-094': true,
  'PRISMATIC-095': true,
  'PRISMATIC-096': true,
  'PRISMATIC-097': true,
  'PRISMATIC-098': true,
  'PRISMATIC-099': true,
  'PRISMATIC-100': true,
  'PRISMATIC-101': true,
  'PRISMATIC-102': true,
  'PRISMATIC-103': true,
  'PRISMATIC-104': true,
  'PRISMATIC-105': true,
  'PRISMATIC-106': true,
  'PRISMATIC-107': true,
  'PRISMATIC-108': true,
  'PRISMATIC-109': true,
  'PRISMATIC-110': true,
  'PRISMATIC-111': true,
  'PRISMATIC-112': true,
  'PRISMATIC-113': true,
  'PRISMATIC-114': true,
  'PRISMATIC-115': true,
  'PRISMATIC-116': true,
  'PRISMATIC-117': true,
  'PRISMATIC-118': true,
  'PRISMATIC-119': true,
  'PRISMATIC-120': true,
  'PRISMATIC-121': true,
  'PRISMATIC-122': true,
  'PRISMATIC-123': true,
  'PRISMATIC-124': true,
  'PRISMATIC-125': true,
  'PRISMATIC-126': true,
  'PRISMATIC-127': true,
  'PRISMATIC-128': true,
  'PRISMATIC-129': true,
  'PRISMATIC-130': true,
  'PRISMATIC-131': true,
  'PRISMATIC-132': true,
  'PRISMATIC-133': true,
  'PRISMATIC-134': true,
  'PRISMATIC-135': true,
  'PRISMATIC-136': true,
  'PRISMATIC-137': true,
  'PRISMATIC-138': true,
  'PRISMATIC-139': true,
  'PRISMATIC-140': true,
  'PRISMATIC-141': true,
  'PRISMATIC-142': true,
  'PRISMATIC-143': true,
  'PRISMATIC-144': true,
  'PRISMATIC-145': true,
  'PRISMATIC-146': true,
  'PRISMATIC-147': true,
  'PRISMATIC-148': true,
  'PRISMATIC-149': true,
  'PRISMATIC-150': true,
  'PRISMATIC-151': true,
  'PRISMATIC-152': true,
  'PRISMATIC-153': true,
  'PRISMATIC-154': true,
  'PRISMATIC-155': true,
  'PRISMATIC-156': true,
  'PRISMATIC-157': true,
  'PRISMATIC-158': true,
  'PRISMATIC-159': true,
  'PRISMATIC-160': true,
  'PRISMATIC-161': true,
  'PRISMATIC-162': true,
  'PRISMATIC-163': true,
  'PRISMATIC-164': true,
  'PRISMATIC-165': true,
  'PRISMATIC-166': true,
  'PRISMATIC-167': true,
  'PRISMATIC-168': true,
  'PRISMATIC-169': true,
  'PRISMATIC-170': true,
  'PRISMATIC-171': true,
  'PRISMATIC-172': true,
  'PRISMATIC-173': true,
  'PRISMATIC-174': true,
  'PRISMATIC-175': true,
  'PRISMATIC-176': true,
  'PRISMATIC-177': true,
  'PRISMATIC-178': true,
  'PRISMATIC-179': true,
  'PRISMATIC-180': true,
  'PRISMATIC-181': true,
  'PRISMATIC-182': true,
  'PRISMATIC-183': true,
  'PRISMATIC-184': true,
  'PRISMATIC-185': true,
  'PRISMATIC-186': true,
  'PRISMATIC-187': true,
  'PRISMATIC-188': true,
  'PRISMATIC-189': true,
  'PRISMATIC-190': true,
  'PRISMATIC-191': true,
  'PRISMATIC-192': true,
  'PRISMATIC-193': true,
  'PRISMATIC-194': true,
  'PRISMATIC-195': true,
  'PRISMATIC-196': true,
  'PRISMATIC-197': true,
  'PRISMATIC-198': true,
  'PRISMATIC-199': true,
  'PRISMATIC-200': true,
  'PRISMATIC-201': true,
  'PRISMATIC-202': true,
  'PRISMATIC-203': true,
  'PRISMATIC-204': true,
  'PRISMATIC-205': true,
  'PRISMATIC-206': true,
  'PRISMATIC-207': true,
  'PRISMATIC-208': true,
  'PRISMATIC-209': true,
  'PRISMATIC-210': true,
  'PRISMATIC-211': true,
  'PRISMATIC-212': true,
  'PRISMATIC-213': true,
  'PRISMATIC-214': true,
  'PRISMATIC-215': true,
  'PRISMATIC-216': true,
  'PRISMATIC-217': true,
  'PRISMATIC-218': true,
  'PRISMATIC-219': true,
  'PRISMATIC-220': true,
  'PRISMATIC-221': true,
  'PRISMATIC-222': true,
  'PRISMATIC-223': true,
  'PRISMATIC-224': true,
  'PRISMATIC-225': true,
  'PRISMATIC-226': true,
  'PRISMATIC-227': true,
  'PRISMATIC-228': true,
  'PRISMATIC-229': true,
  'PRISMATIC-230': true,
  'PRISMATIC-231': true,
  'PRISMATIC-232': true,
  'PRISMATIC-233': true,
  'PRISMATIC-234': true,
  'PRISMATIC-235': true,
  'PRISMATIC-236': true,
  'PRISMATIC-237': true,
  'PRISMATIC-238': true,
  'PRISMATIC-239': true,
  'PRISMATIC-240': true,
  'PRISMATIC-241': true,
  'PRISMATIC-242': true,
  'PRISMATIC-243': true,
  'PRISMATIC-244': true,
  'PRISMATIC-245': true,
  'PRISMATIC-246': true,
  'PRISMATIC-247': true,
  'PRISMATIC-248': true,
  'PRISMATIC-249': true,
  'PRISMATIC-250': true,
  'PRISMATIC-251': true,
  'PRISMATIC-252': true,
  'PRISMATIC-253': true,
  'PRISMATIC-254': true,
  'PRISMATIC-255': true,
  'PRISMATIC-256': true,
  'PRISMATIC-257': true,
  'PRISMATIC-258': true,
  'PRISMATIC-259': true,
  'PRISMATIC-260': true,
  'PRISMATIC-261': true,
  'PRISMATIC-262': true,
  'PRISMATIC-263': true,
  'PRISMATIC-264': true,
  'PRISMATIC-265': true,
  'PRISMATIC-266': true,
  'PRISMATIC-267': true,
  'PRISMATIC-268': true,
  'PRISMATIC-269': true,
  'PRISMATIC-270': true,
  'PRISMATIC-271': true,
  'PRISMATIC-272': true,
  'PRISMATIC-273': true,
  'PRISMATIC-274': true,
  'PRISMATIC-275': true,
  'PRISMATIC-276': true,
  'PRISMATIC-277': true,
  'PRISMATIC-278': true,
  'PRISMATIC-279': true,
  'PRISMATIC-280': true,
  'PRISMATIC-281': true,
  'PRISMATIC-282': true,
  'PRISMATIC-283': true,
  'PRISMATIC-284': true,
  'PRISMATIC-285': true,
  'PRISMATIC-286': true,
  'PRISMATIC-287': true,
  'PRISMATIC-288': true,
  'PRISMATIC-289': true,
  'PRISMATIC-290': true,
  'PRISMATIC-291': true,
  'PRISMATIC-292': true,
  'PRISMATIC-293': true,
  'PRISMATIC-294': true,
  'PRISMATIC-295': true,
  'PRISMATIC-296': true,
  'PRISMATIC-297': true,
  'PRISMATIC-298': true,
  'PRISMATIC-299': true,
  'PRISMATIC-300': true,
  'PRISMATIC-301': true,
  'PRISMATIC-302': true,
  'PRISMATIC-303': true,
  'PRISMATIC-304': true,
  'PRISMATIC-305': true,
  'PRISMATIC-306': true,
  'PRISMATIC-307': true,
  'PRISMATIC-308': true,
  'PRISMATIC-309': true,
  'PRISMATIC-310': true,
  'PRISMATIC-311': true,
  'PRISMATIC-312': true,
  'PRISMATIC-313': true,
  'PRISMATIC-314': true,
  'PRISMATIC-315': true,
  'PRISMATIC-316': true,
  'PRISMATIC-317': true,
  'PRISMATIC-318': true,
  'PRISMATIC-319': true,
  'PRISMATIC-320': true,
  'PRISMATIC-321': true,
  'PRISMATIC-322': true,
  'PRISMATIC-323': true,
  'PRISMATIC-324': true,
  'PRISMATIC-325': true,
  'PRISMATIC-326': true,
  'PRISMATIC-327': true,
  'PRISMATIC-328': true,
  'PRISMATIC-329': true,
  'PRISMATIC-330': true,
  'PRISMATIC-331': true,
  'PRISMATIC-332': true,
  'PRISMATIC-333': true,
  'PRISMATIC-334': true,
  'PRISMATIC-335': true,
  'PRISMATIC-336': true,
  'PRISMATIC-337': true,
  'PRISMATIC-338': true,
  'PRISMATIC-339': true,
  'PRISMATIC-340': true,
  'PRISMATIC-341': true,
  'PRISMATIC-342': true,
  'PRISMATIC-343': true,
  'PRISMATIC-344': true,
  'PRISMATIC-345': true,
  'PRISMATIC-346': true,
  'PRISMATIC-347': true,
  'PRISMATIC-348': true,
  'PRISMATIC-349': true,
  'PRISMATIC-350': true,
  'PRISMATIC-351': true,
  'PRISMATIC-352': true,
  'PRISMATIC-353': true,
  'PRISMATIC-354': true,
  'PRISMATIC-355': true,
  'PRISMATIC-356': true,
  'PRISMATIC-357': true,
  'PRISMATIC-358': true,
  'PRISMATIC-359': true,
  'PRISMATIC-360': true,
  'PRISMATIC-361': true,
  'PRISMATIC-362': true,
  'PRISMATIC-363': true,
  'PRISMATIC-364': true,
  'PRISMATIC-365': true,
  'PRISMATIC-366': true,
  'PRISMATIC-367': true,
  'PRISMATIC-368': true,
  'PRISMATIC-369': true,
  'PRISMATIC-370': true,
  'PRISMATIC-371': true,
  'PRISMATIC-372': true,
  'PRISMATIC-373': true,
  'PRISMATIC-374': true,
  'PRISMATIC-375': true,
  'PRISMATIC-376': true,
  'PRISMATIC-377': true,
  'PRISMATIC-378': true,
  'PRISMATIC-379': true,
  'PRISMATIC-380': true,
  'PRISMATIC-381': true,
  'PRISMATIC-382': true,
  'PRISMATIC-383': true,
  'PRISMATIC-384': true,
  'PRISMATIC-385': true,
  'PRISMATIC-386': true,
  'PRISMATIC-387': true,
  'PRISMATIC-388': true,
  'PRISMATIC-389': true,
  'PRISMATIC-390': true,
  'PRISMATIC-391': true,
  'PRISMATIC-392': true,
  'PRISMATIC-393': true,
  'PRISMATIC-394': true,
  'PRISMATIC-395': true,
  'PRISMATIC-396': true,
  'PRISMATIC-397': true,
  'PRISMATIC-398': true,
  'PRISMATIC-399': true,
  'PRISMATIC-400': true,
  'PRISMATIC-401': true,
  'PRISMATIC-402': true,
  'PRISMATIC-403': true,
  'PRISMATIC-404': true,
  'PRISMATIC-405': true,
  'PRISMATIC-406': true,
  'PRISMATIC-407': true,
  'PRISMATIC-408': true,
  'PRISMATIC-409': true,
  'PRISMATIC-410': true,
  'PRISMATIC-411': true,
  'PRISMATIC-412': true,
  'PRISMATIC-413': true,
  'PRISMATIC-414': true,
  'PRISMATIC-415': true,
  'PRISMATIC-416': true,
  'PRISMATIC-417': true,
  'PRISMATIC-418': true,
  'PRISMATIC-419': true,
  'PRISMATIC-420': true,
  'PRISMATIC-421': true,
  'PRISMATIC-422': true,
  'PRISMATIC-423': true,
  'PRISMATIC-424': true,
  'PRISMATIC-425': true,
  'PRISMATIC-426': true,
  'PRISMATIC-427': true,
  'PRISMATIC-428': true,
  'PRISMATIC-429': true,
  'PRISMATIC-430': true,
  'PRISMATIC-431': true,
  'PRISMATIC-432': true,
  'PRISMATIC-433': true,
  'PRISMATIC-434': true,
  'PRISMATIC-435': true,
  'PRISMATIC-436': true,
  'PRISMATIC-437': true,
  'PRISMATIC-438': true,
  'PRISMATIC-439': true,
  'PRISMATIC-440': true,
  'PRISMATIC-441': true,
  'PRISMATIC-442': true,
  'PRISMATIC-443': true,
  'PRISMATIC-444': true,
  'PRISMATIC-445': true,
  'PRISMATIC-446': true,
  'PRISMATIC-447': true,
  'PRISMATIC-448': true,
  'PRISMATIC-449': true,
  'PRISMATIC-450': true,
  'PRISMATIC-451': true,
  'PRISMATIC-452': true,
  'PRISMATIC-453': true,
  'PRISMATIC-454': true,
  'PRISMATIC-455': true,
  'PRISMATIC-456': true,
  'PRISMATIC-457': true,
  'PRISMATIC-458': true,
  'PRISMATIC-459': true,
  'PRISMATIC-460': true,
  'PRISMATIC-461': true,
  'PRISMATIC-462': true,
  'PRISMATIC-463': true,
  'PRISMATIC-464': true,
  'PRISMATIC-465': true,
  'PRISMATIC-466': true,
  'PRISMATIC-467': true,
  'PRISMATIC-468': true,
  'PRISMATIC-469': true,
  'PRISMATIC-470': true,
  'PRISMATIC-471': true,
  'PRISMATIC-472': true,
  'PRISMATIC-473': true,
  'PRISMATIC-474': true,
  'PRISMATIC-475': true,
  'PRISMATIC-476': true,
  'PRISMATIC-477': true,
  'PRISMATIC-478': true,
  'PRISMATIC-479': true,
  'PRISMATIC-480': true,
  'PRISMATIC-481': true,
  'PRISMATIC-482': true,
  'PRISMATIC-483': true,
  'PRISMATIC-484': true,
  'PRISMATIC-485': true,
  'PRISMATIC-486': true,
  'PRISMATIC-487': true,
  'PRISMATIC-488': true,
  'PRISMATIC-489': true,
  'PRISMATIC-490': true,
  'PRISMATIC-491': true,
  'PRISMATIC-492': true,
  'PRISMATIC-493': true,
  'PRISMATIC-494': true,
  'PRISMATIC-495': true,
  'PRISMATIC-496': true,
  'PRISMATIC-497': true,
  'PRISMATIC-498': true,
  'PRISMATIC-499': true,
  'PRISMATIC-500': true,
  'PRISMATIC-501': true,
  'PRISMATIC-502': true,
  'PRISMATIC-503': true,
  'PRISMATIC-504': true,
  'PRISMATIC-505': true,
  'PRISMATIC-506': true,
  'PRISMATIC-507': true,
  'PRISMATIC-508': true,
  'PRISMATIC-509': true,
  'PRISMATIC-510': true,
  'PRISMATIC-511': true,
  'PRISMATIC-512': true,
  'PRISMATIC-513': true,
  'PRISMATIC-514': true,
  'PRISMATIC-515': true,
  'PRISMATIC-516': true,
  'PRISMATIC-517': true,
  'PRISMATIC-518': true,
  'PRISMATIC-519': true,
  'PRISMATIC-520': true,
  'PRISMATIC-521': true,
  'PRISMATIC-522': true,
  'PRISMATIC-523': true,
  'PRISMATIC-524': true,
  'PRISMATIC-525': true,
  'PRISMATIC-526': true,
  'PRISMATIC-527': true,
  'PRISMATIC-528': true,
  'PRISMATIC-529': true,
  'PRISMATIC-530': true,
  'PRISMATIC-531': true,
  'PRISMATIC-532': true,
  'PRISMATIC-533': true,
  'PRISMATIC-534': true,
  'PRISMATIC-535': true,
  'PRISMATIC-536': true,
  'PRISMATIC-537': true,
  'PRISMATIC-538': true,
  'PRISMATIC-539': true,
  'PRISMATIC-540': true,
  'PRISMATIC-541': true,
  'PRISMATIC-542': true,
  'PRISMATIC-543': true,
  'PRISMATIC-544': true,
  'PRISMATIC-545': true,
  'PRISMATIC-546': true,
  'PRISMATIC-547': true,
  'PRISMATIC-548': true,
  'PRISMATIC-549': true,
  'PRISMATIC-550': true,
  'PRISMATIC-551': true,
  'PRISMATIC-552': true,
  'PRISMATIC-553': true,
  'PRISMATIC-554': true,
  'PRISMATIC-555': true,
  'PRISMATIC-556': true,
  'PRISMATIC-557': true,
  'PRISMATIC-558': true,
  'PRISMATIC-559': true,
  'PRISMATIC-560': true,
  'PRISMATIC-561': true,
  'PRISMATIC-562': true,
  'PRISMATIC-563': true,
  'PRISMATIC-564': true,
  'PRISMATIC-565': true,
  'PRISMATIC-566': true,
  'PRISMATIC-567': true,
  'PRISMATIC-568': true,
  'PRISMATIC-569': true,
  'PRISMATIC-570': true,
  'PRISMATIC-571': true,
  'PRISMATIC-572': true,
  'PRISMATIC-573': true,
  'PRISMATIC-574': true,
  'PRISMATIC-575': true,
  'PRISMATIC-576': true,
  'PRISMATIC-577': true,
  'PRISMATIC-578': true,
  'PRISMATIC-579': true,
  'PRISMATIC-580': true,
  'PRISMATIC-581': true,
  'PRISMATIC-582': true,
  'PRISMATIC-583': true,
  'PRISMATIC-584': true,
  'PRISMATIC-585': true,
  'PRISMATIC-586': true,
  'PRISMATIC-587': true,
  'PRISMATIC-588': true,
  'PRISMATIC-589': true,
  'PRISMATIC-590': true,
  'PRISMATIC-591': true,
  'PRISMATIC-592': true,
  'PRISMATIC-593': true,
  'PRISMATIC-594': true,
  'PRISMATIC-595': true,
  'PRISMATIC-596': true,
  'PRISMATIC-597': true,
  'PRISMATIC-598': true,
  'PRISMATIC-599': true,
  'PRISMATIC-600': true
};
// Used tokens (runtime — page refresh pe reset. Persistent chahiye to localStorage use karein)
const usedTokens = new Set(
  JSON.parse(localStorage.getItem('ppp_used_tokens') || '[]')
);

let discountType   = null;  // 'full' | 'token' | 'manual' | null
let discountPct    = 0;
let activeToken    = null;
let manualDiscAmt  = 0;     // Fixed PKR amount (manual discount ke liye)

// ── LOGIN STATE ────────────────────────────────────────────
// Har school ka password data.js mein schools array mein set karein:
// { id: 1, name: "Al Yaqeen School", emoji: "🏫", password: "alyaqeen123" }
// Agar password field nahi hai to login nahi mangega.
const unlockedSchools = new Set();   // Session mein unlock hue schools
let pendingSchoolId   = null;        // Login ke baad open hone wala school
let pendingSchoolName = '';

// ── LOGIN MODAL HTML (dynamically inject on load) ──────────
function injectLoginModal() {
  if (document.getElementById('login-modal')) return;

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    #login-modal {
      position:fixed;inset:0;z-index:9999;
      display:none;align-items:center;justify-content:center;
      background:rgba(8,55,60,0.55);
      backdrop-filter:blur(6px);
      -webkit-backdrop-filter:blur(6px);
    }
    #login-modal.open { display:flex; }
    #login-modal .lm-card {
      background:#fff;
      border-radius:20px;
      width:100%;max-width:400px;
      margin:16px;
      overflow:hidden;
      box-shadow:0 24px 60px rgba(0,0,0,0.18);
      animation:lm-in 0.25s cubic-bezier(.34,1.56,.64,1);
    }
    @keyframes lm-in {
      from { opacity:0; transform:scale(0.88) translateY(20px); }
      to   { opacity:1; transform:scale(1)    translateY(0);    }
    }
    @keyframes lm-shake {
      0%,100%{ transform:translateX(0); }
      20%    { transform:translateX(-9px); }
      40%    { transform:translateX(9px); }
      60%    { transform:translateX(-6px); }
      80%    { transform:translateX(6px); }
    }
    #login-modal .lm-header {
      background:linear-gradient(135deg,#086765 0%,#0a9e9a 100%);
      padding:32px 28px 28px;
      text-align:center;
      position:relative;
    }
    #login-modal .lm-icon-ring {
      width:64px;height:64px;
      background:rgba(255,255,255,0.15);
      border:2px solid rgba(255,255,255,0.3);
      border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      margin:0 auto 14px;
      font-size:28px;
    }
    #login-modal .lm-title {
      font-size:19px;font-weight:700;color:#fff;
      letter-spacing:0.3px;margin-bottom:4px;
    }
    #login-modal .lm-subtitle {
      font-size:12.5px;color:rgba(255,255,255,0.75);
    }
    #login-modal .lm-body {
      padding:28px 28px 24px;
    }
    #login-modal .lm-label {
      display:block;font-size:12px;font-weight:600;
      color:#374151;letter-spacing:0.6px;
      text-transform:uppercase;margin-bottom:8px;
    }
    #login-modal .lm-input-wrap {
      position:relative;margin-bottom:16px;
    }
    #login-modal .lm-input-wrap svg {
      position:absolute;left:14px;top:50%;transform:translateY(-50%);
      color:#9ca3af;pointer-events:none;
    }
    #login-modal #login-password-input {
      width:100%;padding:13px 44px 13px 42px;
      border:1.5px solid #e5e7eb;border-radius:12px;
      font-size:14px;color:#111827;background:#f9fafb;
      outline:none;transition:border-color .2s,box-shadow .2s;
      letter-spacing:2px;
    }
    #login-modal #login-password-input:focus {
      border-color:#086765;box-shadow:0 0 0 3px rgba(8,103,101,0.12);
      background:#fff;
    }
    #login-modal .lm-eye {
      position:absolute;right:14px;top:50%;transform:translateY(-50%);
      cursor:pointer;color:#9ca3af;font-size:16px;
      user-select:none;
    }
    #login-modal .lm-error {
      display:none;
      align-items:center;gap:8px;
      background:#fef2f2;border:1px solid #fecaca;
      border-radius:10px;padding:11px 14px;
      margin-bottom:16px;
      font-size:13px;color:#dc2626;font-weight:500;
    }
    #login-modal .lm-error.show { display:flex; }
    #login-modal .lm-btns {
      display:flex;gap:10px;
    }
    #login-modal .lm-btn-cancel {
      flex:1;padding:13px;border-radius:12px;
      border:1.5px solid #e5e7eb;background:#fff;
      font-size:14px;font-weight:600;color:#374151;
      cursor:pointer;transition:background .15s,border-color .15s;
    }
    #login-modal .lm-btn-cancel:hover { background:#f3f4f6;border-color:#d1d5db; }
    #login-modal .lm-btn-login {
      flex:2;padding:13px;border-radius:12px;
      border:none;
      background:linear-gradient(135deg,#086765,#0a9e9a);
      font-size:14px;font-weight:700;color:#fff;
      cursor:pointer;
      box-shadow:0 4px 14px rgba(8,103,101,0.35);
      transition:opacity .15s,transform .1s;
      display:flex;align-items:center;justify-content:center;gap:7px;
    }
    #login-modal .lm-btn-login:hover  { opacity:.92; }
    #login-modal .lm-btn-login:active { transform:scale(.97); }
    #login-modal .lm-divider {
      height:1px;background:#f3f4f6;margin:0 28px;
    }
    #login-modal .lm-footer {
      padding:14px 28px;text-align:center;
      font-size:11.5px;color:#9ca3af;
    }
  `;
  document.head.appendChild(style);

  const modal = document.createElement('div');
  modal.id = 'login-modal';
  modal.innerHTML = `
    <div class="lm-card" id="lm-card-inner">

      <!-- Header -->
      <div class="lm-header">
        <div class="lm-icon-ring">&#128274;</div>
        <div class="lm-title" id="login-school-title">School Access</div>
        <div class="lm-subtitle">Authorized personnel only</div>
      </div>

      <!-- Body -->
      <div class="lm-body">

        <label class="lm-label">Sales Rep Name</label>
        <div class="lm-input-wrap" style="margin-bottom:16px">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <input type="text" id="login-name-input" placeholder="Enter your name..." autocomplete="off" style="padding-left:44px;width:100%;height:44px;border:none;outline:none;font-size:14px;font-family:inherit"/>
        </div>

        <label class="lm-label">Access Password</label>
        <div class="lm-input-wrap">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <input type="password" id="login-password-input"
                 placeholder="Enter password..."
                 onkeydown="if(event.key==='Enter') submitLogin()"/>
          <span class="lm-eye" onclick="toggleLoginPwd()" id="lm-eye-btn">&#128065;</span>
        </div>

        <div class="lm-error" id="login-error">
          <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          Incorrect password. Please try again.
        </div>

        <div class="lm-btns">
          <button class="lm-btn-cancel" onclick="closeLoginModal()">Cancel</button>
          <button class="lm-btn-login"  onclick="submitLogin()">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
            Unlock Access
          </button>
        </div>
      </div>

      <div class="lm-divider"></div>
      <div class="lm-footer">&#128274; Prismatic Billing System &mdash; Secured</div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) closeLoginModal(); });
}

function toggleLoginPwd() {
  const inp = document.getElementById('login-password-input');
  const eye = document.getElementById('lm-eye-btn');
  if (inp.type === 'password') {
    inp.type = 'text';
    eye.innerHTML = '&#128064;';
  } else {
    inp.type = 'password';
    eye.innerHTML = '&#128065;';
  }
}

function openLoginModal(schoolId, schoolName, passwordHint) {
  pendingSchoolId   = schoolId;
  pendingSchoolName = schoolName;
  const modal = document.getElementById('login-modal');
  document.getElementById('login-school-title').textContent = schoolName;
  document.getElementById('login-password-input').value = '';
  document.getElementById('login-password-input').type = 'password';
  document.getElementById('lm-eye-btn').innerHTML = '&#128065;';
  document.getElementById('login-error').classList.remove('show');
  modal.classList.add('open');
  setTimeout(() => document.getElementById('login-password-input').focus(), 100);
}

function closeLoginModal() {
  document.getElementById('login-modal').classList.remove('open');
  document.getElementById('login-password-input').value = '';
  document.getElementById('login-error').classList.remove('show');
  pendingSchoolId   = null;
  pendingSchoolName = '';
}

function submitLogin() {
  const repName = document.getElementById('login-name-input') ? document.getElementById('login-name-input').value.trim() : '';
  if (!repName) { const e = document.getElementById('lm-error'); if(e){e.textContent='⚠️ Please enter your name!';e.style.display='block';} return; }
  currentSalesRep = repName;
  const entered = document.getElementById('login-password-input').value;
  const schools = getSchools();
  const school  = schools.find(s => s.id === pendingSchoolId);
  if (!school) return;

  if (entered === school.password) {
    unlockedSchools.add(pendingSchoolId);
    const id   = pendingSchoolId;
    const name = pendingSchoolName;
    closeLoginModal();
    setTimeout(() => loadClasses(id, name), 150);
  } else {
    const errEl = document.getElementById('login-error');
    errEl.classList.add('show');
    document.getElementById('login-password-input').value = '';
    document.getElementById('login-password-input').focus();
    // Shake animation
    const card = document.getElementById('lm-card-inner');
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = 'lm-shake 0.4s ease';
  }
}

// ══════════════════════════════════════════════════════════
//  BILL TYPE SWITCH
// ══════════════════════════════════════════════════════════
function switchBillType(type) {
  billType = type;
  document.getElementById('btn-shop').classList.toggle('active',   type === 'shop');
  document.getElementById('btn-online').classList.toggle('active', type === 'online');
   document.getElementById('shipping-row').style.display = type === 'online' ? 'flex' : 'none';
  updateCart();
}

// ══════════════════════════════════════════════════════════
//  LOGIN
// ══════════════════════════════════════════════════════════
function doLogin() {
  const name = document.getElementById('login-name').value.trim();
  const pwd  = document.getElementById('login-password').value;
  const err  = document.getElementById('login-error');

  if (!name) { err.textContent = '⚠️ Please enter your name!'; return; }
  if (!pwd)  { err.textContent = '⚠️ Please enter the password!'; return; }
  if (pwd !== LOGIN_PASSWORD) { err.textContent = '❌ Incorrect password! Please try again.'; return; }

  currentSalesRep = name;
  document.getElementById('login-overlay').style.display = 'none';
  // Header mein naam dikhao
  document.getElementById('header-rep-name').textContent = '👤 ' + name;
}

function clearLogin() {
  document.getElementById('login-name').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('login-error').textContent = '';
}

function togglePwd() {
  const inp = document.getElementById('login-password');
  const btn = document.getElementById('eye-btn');
  if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
  else                         { inp.type = 'password'; btn.textContent = '👁'; }
}

// ══════════════════════════════════════════════════════════
//  SCHOOLS (local data)
// ══════════════════════════════════════════════════════════
function loadSchools() {
  const grid    = document.getElementById('schools-grid');
  const schools = getSchools();                 // data.js

  if (!schools.length) {
    grid.innerHTML = '<div style="color:#9ca3af;font-size:13px;padding:20px">No schools found. Please check data.js</div>';
    return;
  }

  grid.innerHTML = schools.map(s => {
    const hasPassword = s.password && s.password.trim() !== '';
    const isUnlocked  = unlockedSchools.has(s.id);
    const lockBadge   = hasPassword && !isUnlocked
      ? `<div style="position:absolute;top:10px;right:10px;background:#fee2e2;border-radius:20px;padding:3px 8px;font-size:11px;color:#dc2626;font-weight:600;border:1px solid #fca5a5">&#128274; Locked</div>`
      : (hasPassword && isUnlocked
          ? `<div style="position:absolute;top:10px;right:10px;background:#dcfce7;border-radius:20px;padding:3px 8px;font-size:11px;color:#16a34a;font-weight:600;border:1px solid #86efac">&#128275; Open</div>`
          : '');
    const clickFn = hasPassword && !isUnlocked
      ? `requireLogin(${s.id}, '${escQ(s.name)}')`
      : `loadClasses(${s.id}, '${escQ(s.name)}')`;
    return `
      <div class="school-card" onclick="${clickFn}" style="position:relative">
        ${lockBadge}
        <div class="school-card-icon">${s.emoji || '\uD83C\uDFEB'}</div>
        <div class="school-card-name">${s.name}</div>
        <div class="school-card-sub">View Classes \u2192</div>
      </div>
    `;
  }).join('');
}

function requireLogin(schoolId, schoolName) {
  openLoginModal(schoolId, schoolName);
}

// ══════════════════════════════════════════════════════════
//  CLASSES
// ══════════════════════════════════════════════════════════
function loadClasses(schoolId, schoolName) {
  currentSchoolId = schoolId;
  currentSchool   = schoolName;

  setText('classes-school-name', schoolName);
  setText('bc-school',  schoolName);
  setText('bc-school2', schoolName);

  show('classes-card');
  hide('schools-card');
  hide('books-card');

  const container = document.getElementById('classes-container');
  const classes   = getClasses(schoolId);      // data.js

  if (!classes.length) {
    container.innerHTML = '<div style="color:#9ca3af;font-size:13px">No classes found for this school in data.js</div>';
    return;
  }

  const regular = classes.filter(c => c.classType !== 'Hifz');
  const hifz    = classes.filter(c => c.classType === 'Hifz');

  const renderCards = (list, startIdx) => list.map((c, i) => `
    <div class="class-card" onclick="loadBooks(${c.id}, '${escQ(c.name)}')">
      <div class="class-num">${String(startIdx + i + 1).padStart(2,'0')}</div>
      <div class="class-name">${c.name}</div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="classes-section">
      <div class="classes-section-label">🎓 Regular Classes</div>
      <div class="classes-grid">${renderCards(regular, 0)}</div>
    </div>
    ${hifz.length ? `
    <div class="classes-section" style="margin-top:20px">
      <div class="classes-section-label hifz">📖 Hifz Classes</div>
      <div class="classes-grid">${renderCards(hifz, regular.length)}</div>
    </div>` : ''}
  `;
}

// ══════════════════════════════════════════════════════════
//  BOOKS
// ══════════════════════════════════════════════════════════
function loadBooks(classId, className) {
  currentClass = className;

  setText('books-class-title', currentSchool + ' — ' + className);
  setText('bc-class', className);

  // Modal mein class auto-fill
  setVal('shop-class',   className);
  setVal('online-class', className);

  show('books-card');
  hide('schools-card');
  hide('classes-card');

  allBooks = getBooks(classId);               // data.js

  // Filter pills reset
  document.querySelectorAll('.filter-pill').forEach((p, i) => p.classList.toggle('active', i === 0));

  renderBooks(allBooks);
}

function renderBooks(books) {
  const grid = document.getElementById('books-grid');
  if (!books.length) {
    grid.innerHTML = '<div style="color:#9ca3af;font-size:13px;padding:20px">No books found for this class in data.js</div>';
    return;
  }

  const isExtra = (currentClass === 'For More Books & Notebooks');

  grid.innerHTML = books.map(b => {
    const inCart   = cart.find(i => i.id === b.id);
    const emoji    = bookEmoji(b.bookType);
    const tagClass = bookTag(b.bookType);
    const qty      = inCart ? inCart.qty : 0;

    if (isExtra) {
      return `
        <div class="book-card ${inCart ? 'in-cart' : ''}" id="bc-${b.id}">
          <div class="book-card-top">
            <div class="book-emoji">${emoji}</div>
            <div class="book-info">
              <div class="book-name">${b.name}</div>
              <div class="book-pub">${b.publisher || 'Prismatic'}</div>
              <span class="book-type-tag ${tagClass}">${b.bookType}</span>
            </div>
          </div>
          <div class="book-card-bottom">
            <div class="book-price">PKR ${Number(b.price).toLocaleString()}</div>
            <div class="qty-control" id="qc-${b.id}">
              <button class="qty-btn" onclick="changeQty(${b.id}, '${escQ(b.name)}', ${b.price}, '${b.bookType}', '${emoji}', -1)">−</button>
              <span class="qty-val" id="qv-${b.id}">${qty}</span>
              <button class="qty-btn" onclick="changeQty(${b.id}, '${escQ(b.name)}', ${b.price}, '${b.bookType}', '${emoji}', +1)">+</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="book-card ${inCart ? 'in-cart' : ''}" id="bc-${b.id}">
        <div class="book-card-top">
          <div class="book-emoji">${emoji}</div>
          <div class="book-info">
            <div class="book-name">${b.name}</div>
            <div class="book-pub">${b.publisher || 'Prismatic'}</div>
            <span class="book-type-tag ${tagClass}">${b.bookType}</span>
          </div>
        </div>
        <div class="book-card-bottom">
          <div class="book-price">PKR ${Number(b.price).toLocaleString()}</div>
          <button class="add-btn ${inCart ? 'remove' : 'add'}"
            onclick="toggleCart(${b.id}, '${escQ(b.name)}', ${b.price}, '${b.bookType}', '${emoji}')">
            ${inCart ? '✓ Remove' : '+ Add'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function addAllBooks() {
  if (!allBooks.length) return;
  let added = 0;
  allBooks.forEach(b => {
    if (!cart.find(i => i.id === b.id)) {
      cart.push({ id: b.id, name: b.name, price: Number(b.price), type: b.bookType, emoji: bookEmoji(b.bookType), class: currentClass, school: currentSchool });
      added++;
    }
  });
  updateCart();
  renderBooks(allBooks);
}

function filterBooks(type, btn) {
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const filtered = type === 'All' ? allBooks : allBooks.filter(b => b.bookType === type);
  renderBooks(filtered);
}

// ══════════════════════════════════════════════════════════
//  CART
// ══════════════════════════════════════════════════════════
function toggleCart(id, name, price, type, emoji) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx > -1) {
    cart.splice(idx, 1);
  } else {
    cart.push({ id, name, price: Number(price), type, emoji, class: currentClass, school: currentSchool });
  }
  updateCart();
  refreshBookCard(id);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
  refreshBookCard(id);
}

// ── DISCOUNT FUNCTIONS ────────────────────────────────────

function toggleFullDiscount() {
  if (discountType === 'full') {
    // Remove full course discount
    discountType = null;
    discountPct  = 0;
    document.getElementById('disc-full-btn').classList.remove('disc-active');
  } else {
    // Remove token discount first if active
    if (discountType === 'token') removeTokenDiscount(false);
    discountType = 'full';
    discountPct  = 5;
    document.getElementById('disc-full-btn').classList.add('disc-active');
    document.getElementById('disc-full-btn').textContent = '✅ Full Course (-5%)';
  }
  updateCart();
}

function openTokenModal() {
  document.getElementById('token-input').value = '';
  document.getElementById('token-error').style.display = 'none';
  document.getElementById('token-modal').classList.add('open');
  setTimeout(() => document.getElementById('token-input').focus(), 100);
}

function applyToken() {
  const code = document.getElementById('token-input').value.trim().toUpperCase();
  const errEl = document.getElementById('token-error');
  errEl.style.display = 'none';

  if (!code) {
    errEl.textContent = '⚠️ Please enter a token number!';
    errEl.style.display = 'block';
    return;
  }
  if (usedTokens.has(code)) {
    errEl.textContent = '❌ This token has already been used and has expired!';
    errEl.style.display = 'block';
    return;
  }
  if (!(code in TOKEN_DB) || TOKEN_DB[code] === false) {
    errEl.textContent = '❌ Invalid token! This token is not valid.';
    errEl.style.display = 'block';
    return;
  }

  // Valid token — apply
  // Remove full discount if active
  if (discountType === 'full') {
    discountType = null;
    discountPct  = 0;
    document.getElementById('disc-full-btn').classList.remove('disc-active');
    document.getElementById('disc-full-btn').textContent = '🎓 Full Course';
  }

  // Token number se discount percentage calculate karo
  const tokenNum = parseInt(code.replace('PRISMATIC-', ''), 10);
  let tokenDisc = 5; // default
  if (tokenNum >= 301 && tokenNum <= 350) tokenDisc = 10;
  else if (tokenNum >= 201 && tokenNum <= 300) tokenDisc = 8;
  else if (tokenNum >= 1   && tokenNum <= 200) tokenDisc = 5;

  discountType = 'token';
  discountPct  = tokenDisc;
  activeToken  = code;

  document.getElementById('disc-token-btn').classList.add('disc-active');
  document.getElementById('disc-token-btn').textContent = '✅ Token: ' + code + ' (-' + tokenDisc + '%)';
  closeModal('token-modal');
  updateCart();
}

function removeTokenDiscount(updateUI = true) {
  discountType = null;
  discountPct  = 0;
  activeToken  = null;
  document.getElementById('disc-token-btn').classList.remove('disc-active');
  document.getElementById('disc-token-btn').innerHTML = '\uD83C\uDF9F Token Discount';
  if (updateUI) updateCart();
}

function expireToken(code) {
  // Mark token as used
  TOKEN_DB[code] = false;
  usedTokens.add(code);
  // Persist in localStorage
  localStorage.setItem('ppp_used_tokens', JSON.stringify([...usedTokens]));
}

// ── MANUAL DISCOUNT ───────────────────────────────────────
function openManualDiscountModal() {
  document.getElementById('manual-disc-type').value = 'amount';
  document.getElementById('manual-disc-amount').value = '';
  document.getElementById('manual-disc-pct').value = '';
  document.getElementById('manual-disc-error').style.display = 'none';
  toggleManualDiscType();
  document.getElementById('manual-discount-modal').classList.add('open');
  setTimeout(() => document.getElementById('manual-disc-amount').focus(), 100);
}

function toggleManualDiscType() {
  const t = document.getElementById('manual-disc-type').value;
  document.getElementById('manual-disc-amount-wrap').style.display = t === 'amount'  ? 'block' : 'none';
  document.getElementById('manual-disc-pct-wrap').style.display    = t === 'percent' ? 'block' : 'none';
}

function applyManualDiscount() {
  const type     = document.getElementById('manual-disc-type').value;
  const errEl    = document.getElementById('manual-disc-error');
  const subtotal = cart.reduce((s, i) => s + i.price, 0);
  errEl.style.display = 'none';

  let amt = 0, pct = 0;
  if (type === 'amount') {
    amt = parseInt(document.getElementById('manual-disc-amount').value) || 0;
    if (amt <= 0 || amt >= subtotal) {
      errEl.textContent = amt <= 0 ? '⚠️ Please enter a valid amount!' : '⚠️ Discount cannot be equal to or more than the total!';
      errEl.style.display = 'block'; return;
    }
  } else {
    pct = parseInt(document.getElementById('manual-disc-pct').value) || 0;
    if (pct <= 0 || pct >= 100) {
      errEl.textContent = '⚠️ Percentage must be between 1 and 99!';
      errEl.style.display = 'block'; return;
    }
  }

  // Dusre discounts hataao
  if (discountType === 'full') {
    discountType = null; discountPct = 0;
    document.getElementById('disc-full-btn').classList.remove('disc-active');
    document.getElementById('disc-full-btn').textContent = '🎓 Full Course Discount';
  }
  if (discountType === 'token') removeTokenDiscount(false);

  discountType  = 'manual';
  manualDiscAmt = amt;
  discountPct   = pct;

  const label = amt > 0 ? '✅ Manual: PKR ' + amt.toLocaleString() : '✅ Manual: ' + pct + '%';
  document.getElementById('disc-manual-btn').classList.add('disc-active');
  document.getElementById('disc-manual-btn').textContent = label;

  closeModal('manual-discount-modal');
  updateCart();
}

function toggleManualDiscount() {
  if (discountType === 'manual') {
    discountType = null; discountPct = 0; manualDiscAmt = 0;
    document.getElementById('disc-manual-btn').classList.remove('disc-active');
    document.getElementById('disc-manual-btn').textContent = '✏️ Manual Discount';
    updateCart();
  } else {
    openManualDiscountModal();
  }
}

function clearCart() {
  cart = [];
  updateCart();
  renderBooks(allBooks);
}

function refreshBookCard(id) {
  const card = document.getElementById('bc-' + id);
  if (!card) return;
  const inCart = !!cart.find(i => i.id === id);
  card.classList.toggle('in-cart', inCart);
  const btn = card.querySelector('.add-btn');
  if (btn) {
    btn.textContent = inCart ? '✓ Remove' : '+ Add';
    btn.className   = 'add-btn ' + (inCart ? 'remove' : 'add');
  }
}

function updateCart() {
   const subtotal    = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
  const count       = cart.length;
  let discAmt = 0;
  if (discountType === 'manual') {
    discAmt = manualDiscAmt > 0
      ? Math.min(manualDiscAmt, subtotal)
      : Math.round(subtotal * discountPct / 100);
  } else {
    discAmt = Math.round(subtotal * discountPct / 100);
  }
  const afterDisc   = subtotal - discAmt;

  setText('cart-count',       count);
  setText('cart-items-count', count);
  setText('cart-subtotal',    'PKR ' + subtotal.toLocaleString());

  const discRow = document.getElementById('discount-row');
  if (discAmt > 0 && count > 0) {
    discRow.style.display = 'flex';
    setText('cart-discount', '- PKR ' + discAmt.toLocaleString());
    let dlabel = 'Discount';
    if (discountType === 'full')        dlabel = 'Discount (5%)';
    else if (discountType === 'token')  dlabel = 'Token Discount (' + discountPct + '%)';
    else if (discountType === 'manual') dlabel = manualDiscAmt > 0 ? 'Manual Discount (PKR)' : 'Manual Discount (' + discountPct + '%)';
    setText('discount-label', dlabel);
  } else {
    discRow.style.display = 'none';
  }

  setText('cart-total', 'PKR ' + afterDisc.toLocaleString());
  document.getElementById('print-btn').disabled = count === 0;

  const itemsEl = document.getElementById('cart-items');
  if (!cart.length) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>No items in cart</p>
        <small>Select books to add to your bill</small>
      </div>`;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}${item.qty > 1 ? ` <span style="background:#e6f4f4;color:#086765;font-size:11px;font-weight:700;padding:2px 7px;border-radius:20px">x${item.qty}</span>` : ''}</div>
        <div class="cart-item-price">PKR ${(item.price * (item.qty || 1)).toLocaleString()}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
}

// ══════════════════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════════════════
function goToSchools() {
  show('schools-card');
  hide('classes-card');
  hide('books-card');
}

// ══════════════════════════════════════════════════════════
//  FULL COURSE — sari books ek baar mein add karo
// ══════════════════════════════════════════════════════════
function addFullCourse(classId, className) {
  const books = getBooks(classId);
  if (!books.length) { alert('No books found for this class!'); return; }

  // Jo books already cart mein hain unhe skip karo
  let added = 0;
  books.forEach(b => {
    if (!cart.find(i => i.id === b.id)) {
      cart.push({
        id: b.id,
        name: b.name,
        price: Number(b.price),
        type: b.bookType,
        emoji: bookEmoji(b.bookType),
        class: className,
        school: currentSchool
      });
      added++;
    }
  });

  // Class aur school state update karo
  currentClass = className;
  setVal('shop-class',   className);
  setVal('online-class', className);

  updateCart();

  if (added > 0) {
    alert(className + ' — full course added!\n' + added + ' items added to cart.');
  } else {
    alert('This course is already in the cart!');
  }
}
function goToClasses() {
  hide('schools-card');
  show('classes-card');
  hide('books-card');
}

// ══════════════════════════════════════════════════════════
//  MODALS
// ══════════════════════════════════════════════════════════
function openBillModal() {
  if (!cart.length) return;
  if (billType === 'online') {
    const allInCart = allBooks.length > 0 && allBooks.every(b => cart.find(i => i.id === b.id));
    const inp  = document.getElementById('online-shipping');
    const note = document.querySelector('.shipping-note');
    if (allInCart) {
      inp.value       = '';
      inp.placeholder = 'FREE';
      inp.disabled    = true;
      inp.style.cssText = 'color:#16a34a;font-weight:700;background:#f0fdf4;';
      if (note) note.innerHTML = '<span style="color:#16a34a;font-weight:600">🎉 Full course taken — Shipping is free!</span>';
    } else {
      inp.value       = '';
      inp.placeholder = '200';
      inp.disabled    = false;
      inp.style.cssText = '';
      if (note) note.textContent = '⚡ Manually enter shipping charges';
    }
  }
  const id = billType === 'shop' ? 'shop-modal' : 'online-modal';
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close modal when clicking outside
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
  }
});

function updateShippingPreview() {
  const shipping = Number(document.getElementById('online-shipping').value) || 0;
  setText('cart-shipping', 'PKR ' + shipping.toLocaleString());
  const subtotal  = cart.reduce((s, i) => s + i.price, 0);
  const discAmt   = Math.round(subtotal * discountPct / 100);
  setText('cart-total', 'PKR ' + (subtotal - discAmt + shipping).toLocaleString());
}

// ══════════════════════════════════════════════════════════
//  BILL GENERATION
// ══════════════════════════════════════════════════════════
function generateShopBill() {
  const name    = document.getElementById('shop-student-name').value.trim();
  const contact = document.getElementById('shop-contact').value.trim();
  if (!name || !contact) { alert('Please enter student name and contact number!'); return; }
  const payment = document.querySelector('input[name="shop-payment"]:checked')?.value || 'Cash';
  closeModal('shop-modal');
  printBill({ name, contact, address: '', shipping: 0, type: 'shop', payment });
}

function generateOnlineBill() {
  const name     = document.getElementById('online-student-name').value.trim();
  const contact  = document.getElementById('online-contact').value.trim();
  const address  = document.getElementById('online-address').value.trim();
  const inp      = document.getElementById('online-shipping');
  const isFree   = inp.disabled;
  const shipping = isFree ? 0 : (Number(inp.value) || 0);
  if (!name || !contact || !address) { alert('Please fill in all required fields!'); return; }
  const payment = document.querySelector('input[name="online-payment"]:checked')?.value || 'Cash';
  // Reset input for next time
  inp.disabled    = false;
  inp.placeholder = '200';
  inp.style.cssText = '';
  const shippingFree = isFree;
  closeModal('online-modal');
  printBill({ name, contact, address, shipping, shippingFree, type: 'online', payment });
}

function printBill({ name, contact, address, shipping, shippingFree = false, type, payment = 'Cash' }) {
  const now       = new Date();
  const dateStr   = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  const timeStr   = now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
  const salesRep  = currentSalesRep || 'Unknown';
  const classKey = 'ppp_' + currentClass.replace(/\s+/g, '_');
  const billCounter = (parseInt(localStorage.getItem(classKey) || '0') + 1);
  localStorage.setItem(classKey, billCounter);
  const invoiceNo = 'PPP-' + String(billCounter).padStart(3, '0');
  const subtotal   = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
  let discAmt = 0;
  if (discountType === 'manual') {
    discAmt = manualDiscAmt > 0 ? Math.min(manualDiscAmt, subtotal) : Math.round(subtotal * discountPct / 100);
  } else {
    discAmt = Math.round(subtotal * discountPct / 100);
  }
  const discLabel  = discountType === 'full'   ? 'Full Course Discount (10%)'
                   : discountType === 'token'  ? 'Token Discount (10%) — ' + activeToken
                   : discountType === 'manual' ? 'Discount'
                   : '';
  const grandTotal = subtotal - discAmt + shipping;

  // Deduct inventory
  if (discountType === 'token' && activeToken) {
    expireToken(activeToken);
    removeTokenDiscount(false);
    discountType = null; discountPct = 0;
  } else if (discountType === 'full') {
    discountType = null; discountPct = 0;
    document.getElementById('disc-full-btn').classList.remove('disc-active');
    document.getElementById('disc-full-btn').textContent = '\u{1F393} Full Course';
  } else if (discountType === 'manual') {
    discountType = null; discountPct = 0; manualDiscAmt = 0;
    document.getElementById('disc-manual-btn').classList.remove('disc-active');
    document.getElementById('disc-manual-btn').textContent = '✏️ Manual Discount';
  }

  const textbooks  = cart.filter(i => i.type === 'Textbook');
  const notebooks  = cart.filter(i => i.type === 'Notebook');
  const stationery = cart.filter(i => i.type === 'Stationery');
  const allItems   = [...textbooks, ...notebooks, ...stationery];

  const rows = allItems.map((item, i) => `
    <tr style="background:${i % 2 === 0 ? '#f9fafb' : '#fff'}">
      <td style="padding:9px 12px;border-bottom:1px solid #e5e7eb">${i + 1}</td>
      <td style="padding:9px 12px;border-bottom:1px solid #e5e7eb;font-weight:500">${item.name}${(item.qty||1)>1?` <span style="background:#e6f4f4;color:#086765;font-size:11px;font-weight:700;padding:2px 6px;border-radius:10px">x${item.qty}</span>`:''}</td>
      <td style="padding:9px 12px;border-bottom:1px solid #e5e7eb;color:#6b7280">${item.type}</td>
      <td style="padding:9px 12px;border-bottom:1px solid #e5e7eb;text-align:right;font-weight:600;color:#086765">PKR ${(item.price*(item.qty||1)).toLocaleString()}</td>
    </tr>
  `).join('');

  const billHtml = `<!DOCTYPE html>
<html lang="ur" dir="ltr">
<head>
  <meta charset="UTF-8"/>
  <title>Bill ${invoiceNo}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Segoe UI',Arial,sans-serif;color:#111827;background:#fff}
    .page{max-width:720px;margin:0 auto;padding:36px}
    .header{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:20px;border-bottom:3px solid #086765;margin-bottom:24px}
    .logo{width:52px;height:52px;background:#086765;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;font-weight:700;margin-bottom:6px;font-family:Georgia,serif}
    .brand-name{font-size:17px;font-weight:700;color:#111827}
    .brand-sub{font-size:11px;color:#6b7280;margin-top:2px}
    .brand-addr{font-size:11px;color:#9ca3af;margin-top:2px}
    .invoice-meta{text-align:right}
    .invoice-meta h2{font-size:26px;font-weight:800;color:#086765;letter-spacing:1px}
    .inv-no{font-size:14px;font-weight:600;margin-top:4px;color:#374151}
    .inv-date{font-size:13px;font-weight:600;color:#374151;margin-top:4px}.inv-time{font-size:12px;color:#6b7280;margin-top:2px}.inv-rep{font-size:12px;color:#086765;font-weight:600;margin-top:3px}
    .badge{background:#e6f4f4;border:1px solid #a7d7d6;border-radius:8px;padding:10px 16px;margin-bottom:20px;font-size:13px;color:#054f4d;font-weight:600;text-align:center}
    .delivery-badge{background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;padding:10px 16px;margin-bottom:20px;font-size:13px;color:#92400e;font-weight:600}
    .info-row{display:flex;gap:16px;margin-bottom:24px;flex-wrap:wrap}
    .info-box{flex:1;min-width:160px;background:#f9fafb;border-radius:8px;padding:14px;border:1px solid #e5e7eb}
    .info-box h4{font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#9ca3af;margin-bottom:8px}
    .info-box p{font-size:13px;line-height:1.7;color:#374151}
    table{width:100%;border-collapse:collapse;margin-bottom:20px;font-size:13px}
    thead tr{background:#086765;color:#fff}
    thead th{padding:11px 12px;text-align:left;font-weight:600}
    .summary{display:flex;justify-content:flex-end;margin-bottom:24px}
    .summary-table{width:260px}
    .summary-table td{padding:7px 0;font-size:13px;color:#374151}
    .summary-table td:last-child{text-align:right;font-weight:500}
    .total-row td{border-top:2px solid #086765;padding-top:10px;font-size:16px;font-weight:700;color:#086765}
    .footer{text-align:center;margin-top:28px;padding-top:16px;border-top:1px solid #e5e7eb;color:#9ca3af;font-size:11px;line-height:1.8}
    @media print{
      body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .page{padding:20px}
    }
  </style>
</head>
<body>
<div class="page">

  <!-- HEADER -->
  <div class="header">
    <div>
      <div class="logo">P</div>
      <div class="brand-name">Prismatic Printers &amp; Publishers</div>
      <div class="brand-sub">PRINTERS AND PUBLISHERS (PVT.) LTD.</div>
      <div class="brand-addr">Shop no 4, Al hamra Markaz, near Multi chowk, Naziambad no 2, Karachi | +92 330 3425676</div>
    </div>
    <div class="invoice-meta">
      <h2>${type === 'shop' ? 'SHOP BILL' : 'DELIVERY BILL'}</h2>
      <div class="inv-no">#${invoiceNo}</div>
      <div class="inv-date">${dateStr}</div>
      <div class="inv-time">${timeStr}</div>
      <div class="inv-rep">👤 ${salesRep}</div>
    </div>
  </div>

  <!-- SCHOOL / CLASS BADGE -->
  <div class="badge">📚 ${currentSchool} &mdash; ${currentClass}</div>

  <!-- DELIVERY ADDRESS BADGE -->
  ${type === 'online' ? `<div class="delivery-badge">🚚 Online Delivery Order &mdash; ${address}</div>` : ''}

  <!-- INFO ROW -->
  <div class="info-row">
    <div class="info-box">
      <h4>Bill From</h4>
      <p><strong>Prismatic Printers &amp; Publishers</strong><br>
         Shop no 4, Al Hamra Markaz<br>Near Multi Chowk, Nazimabad No. 2<br>Karachi, Pakistan<br>+923303425676</p>
    </div>
    <div class="info-box">
      <h4>Bill To</h4>
      <p><strong>${name}</strong><br>${contact}${type === 'online' ? '<br>' + address : ''}</p>
    </div>
    <div class="info-box">
      <h4>Payment Method</h4>
      <p style="font-size:15px">${payment === 'Cash' ? '💵' : payment === 'Easypaisa' ? '📱' : '🏦'} <strong>${payment}</strong></p>
    </div>
    <div class="info-box">
      <h4>Summary</h4>
      <p>📖 Textbooks: <strong>${textbooks.length}</strong><br>
         📓 Notebooks: <strong>${notebooks.length}</strong><br>
         ✏️ Stationery: <strong>${stationery.length}</strong><br>
         📦 Total Items: <strong>${allItems.length}</strong></p>
    </div>
  </div>

  <!-- ITEMS TABLE -->
  <table>
    <thead>
      <tr><th>#</th><th>Item Name</th><th>Category</th><th style="text-align:right">Price</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <!-- TOTALS -->
  <div class="summary">
    <table class="summary-table">
      <tr><td>Subtotal</td><td>PKR ${subtotal.toLocaleString()}</td></tr>
      ${discAmt > 0 ? `<tr style="color:#16a34a"><td>${discLabel}</td><td>- PKR ${discAmt.toLocaleString()}</td></tr>` : ''}
      ${type === 'online' ? `<tr><td>Shipping Charges</td><td>${shippingFree ? '<span style="color:#16a34a;font-weight:700">FREE 🎉</span>' : 'PKR ' + shipping.toLocaleString()}</td></tr>` : ''}
      <tr class="total-row"><td>Grand Total</td><td>PKR ${grandTotal.toLocaleString()}</td></tr>
    </table>
  </div>

  <!-- FOOTER -->
  <div class="footer">
    <p>✅ Thank you! Thank you so much for your trust — Prismatic Printers &amp; Publishers</p>
    <p style="margin-top:4px">Computer-generated bill — No signature required | Invoice: ${invoiceNo}</p>
  </div>

</div>
</body>
</html>`;

  // Print in new window
  const win = window.open('', '_blank', 'width=820,height=920');
  if (!win) { alert('Pop-up blocked! Please allow pop-ups in your browser settings.'); return; }
  win.document.write(billHtml);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
    // Clear modal fields
    ['shop-student-name','shop-contact',
     'online-student-name','online-contact','online-address','online-shipping']
      .forEach(id => setVal(id, ''));
  }, 600);
}

// ══════════════════════════════════════════════════════════
//  UTILITY HELPERS
// ══════════════════════════════════════════════════════════
function show(id) { document.getElementById(id).style.display = 'block'; }
function hide(id) { document.getElementById(id).style.display = 'none';  }
function setText(id, val) { document.getElementById(id).textContent = val; }
function setVal(id, val)  { const el = document.getElementById(id); if (el) el.value = val; }
function escQ(str)        { return String(str).replace(/'/g, "\\'"); }
function bookEmoji(type)  { return type === 'Textbook' ? '📖' : type === 'Notebook' ? '📓' : '✏️'; }
function bookTag(type)    { return type === 'Textbook' ? 'tag-textbook' : type === 'Notebook' ? 'tag-notebook' : 'tag-stationery'; }

function changeQty(id, name, price, type, emoji, delta) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx > -1) {
    cart[idx].qty = (cart[idx].qty || 1) + delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
  } else if (delta > 0) {
    cart.push({ id, name, price: Number(price), type, emoji, qty: 1, class: currentClass, school: currentSchool });
  }
  // Update qty display
  const qv = document.getElementById('qv-' + id);
  const bc = document.getElementById('bc-' + id);
  const inCart = cart.find(i => i.id === id);
  if (qv) qv.textContent = inCart ? inCart.qty : 0;
  if (bc) bc.classList.toggle('in-cart', !!inCart);
  updateCart();
}

// ══════════════════════════════════════════════════════════
//  INVENTORY SYSTEM
//  localStorage key: ppp_inventory
//  Structure: { bookId: { enterQty: N, totalQty: N } }
// ══════════════════════════════════════════════════════════

// ── Load/Save helpers ──
function invGetData() {
  try { return JSON.parse(localStorage.getItem('ppp_inventory') || '{}'); }
  catch(e) { return {}; }
}
function invSaveData(data) {
  localStorage.setItem('ppp_inventory', JSON.stringify(data));
}

// ── Deduct items from inventory when a bill is generated ──
function invDeductBill(cartItems) {
  const inv = invGetData();
  cartItems.forEach(item => {
    const id = String(item.id);
    if (!inv[id]) inv[id] = { enterQty: 0, totalQty: 0, soldQty: 0 };
    if (inv[id].totalQty > 0) {
      inv[id].totalQty = Math.max(0, inv[id].totalQty - 1);
    }
    inv[id].soldQty = (inv[id].soldQty || 0) + 1;
  });
  invSaveData(inv);
}

// ── Open inventory panel ──
let invCurrentFilter = 'All';
function openInventoryPanel() {
  const modal = document.getElementById('inventory-modal');
  modal.classList.add('open');
  // Populate school dropdown
  const schoolSel = document.getElementById('inv-school-select');
  const schools   = getSchools();
  schoolSel.innerHTML = '<option value="">— Select School —</option>' +
    schools.map(s => `<option value="${s.id}">${s.emoji || '🏫'} ${s.name}</option>`).join('');
  document.getElementById('inv-table-wrap').innerHTML = `
    <div style="text-align:center;padding:60px 20px;color:#9ca3af">
      <div style="font-size:3rem;margin-bottom:12px">📦</div>
      <div style="font-size:15px;font-weight:600">Select a School</div>
      <div style="font-size:13px;margin-top:4px">Select a school above to view inventory</div>
    </div>`;
  document.getElementById('inv-stats-bar').style.display = 'none';
  invCurrentFilter = 'All';
  // Reset filter pills
  document.querySelectorAll('.inv-filter-btn').forEach((b,i) => b.classList.toggle('active', i===0));
}

function closeInventoryPanel() {
  document.getElementById('inventory-modal').classList.remove('open');
  // Reset bill type bar
  document.getElementById('btn-inventory').classList.remove('active');
}

// ── Load classes into inventory dropdown ──
// ── School select — seedha saari books load karo ──
function invLoadBooks() {
  const schoolId = Number(document.getElementById('inv-school-select').value);
  if (!schoolId) {
    document.getElementById('inv-table-wrap').innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:#9ca3af">
        <div style="font-size:3rem;margin-bottom:12px">📦</div>
        <div style="font-size:15px;font-weight:600">Select a School</div>
      </div>`;
    document.getElementById('inv-stats-bar').style.display = 'none';
    return;
  }
  invCurrentFilter = 'All';
  document.querySelectorAll('.inv-filter-btn').forEach((b,i) => b.classList.toggle('active', i===0));
  invRenderTable(schoolId, 'All');
}

function invFilter(type, btn) {
  invCurrentFilter = type;
  if (btn) {
    document.querySelectorAll('.inv-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const schoolId = Number(document.getElementById('inv-school-select').value);
  if (!schoolId) return;
  invRenderTable(schoolId, type);
}

function invFilterByType() {
  const type = document.getElementById('inv-type-select').value;
  invFilter(type, null);
}

function invRenderTable(schoolId, filter) {
  const allClasses = getClasses(schoolId);
  let rawBooks = [];
  allClasses.forEach(c => { rawBooks = rawBooks.concat(getBooks(c.id)); });

  // Stationery exclude + duplicates (same name+price) ek baar
  const seen = new Set();
  const allBooks = rawBooks.filter(b => {
    if (b.bookType === 'Stationery') return false;
    const key = b.name.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const inv   = invGetData();
  const books = filter === 'All' ? allBooks : allBooks.filter(b => b.bookType === filter);

  // Stats (always from all books)
  const totalItems = allBooks.length;
  let inStock = 0, lowStock = 0, outStock = 0;
  allBooks.forEach(b => {
    const qty = inv[String(b.id)]?.totalQty ?? 0;
    if (qty === 0)      outStock++;
    else if (qty <= 5)  lowStock++;
    else                inStock++;
  });
  document.getElementById('inv-stat-total').textContent   = totalItems;
  document.getElementById('inv-stat-instock').textContent = inStock;
  document.getElementById('inv-stat-low').textContent     = lowStock;
  document.getElementById('inv-stat-out').textContent     = outStock;
  document.getElementById('inv-stats-bar').style.display  = 'block';

  if (!books.length) {
    document.getElementById('inv-table-wrap').innerHTML =
      '<div style="text-align:center;padding:40px;color:#9ca3af">No items in this category</div>';
    return;
  }

  const rows = books.map(b => {
    const id       = String(b.id);
    const enterQty = inv[id]?.enterQty ?? 0;
    const totalQty = inv[id]?.totalQty ?? 0;
    const soldQty  = inv[id]?.soldQty  ?? 0;
    const badgeCls = totalQty === 0 ? 'empty' : totalQty <= 5 ? 'low' : 'good';
    const soldCls  = soldQty === 0 ? 'color:#9ca3af' : 'color:#7c3aed;font-weight:700';
    const typeCls  = b.bookType;
    return `<tr data-book-type="${b.bookType}">
      <td style="font-weight:500;color:#111827">${b.name}</td>
      <td><span class="inv-type-tag ${typeCls}">${bookEmoji(b.bookType)} ${b.bookType}</span></td>
      <td style="color:#6b7280;font-size:12px">${b.publisher || '—'}</td>
      <td style="text-align:right;font-weight:600;color:#086765">PKR ${b.price.toLocaleString()}</td>
      <td>
        <div style="display:flex;align-items:center;gap:6px">
          <input class="inv-qty-input" id="inv-eq-${id}" type="number" min="0" value="${enterQty}"
                 placeholder="0" title="Enter quantity"/>
          <button onclick="invSaveEnterQty('${id}', 'add', ${schoolId})"
            style="padding:5px 10px;background:#086765;color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer">
            + Add
          </button>
          <button onclick="invSaveEnterQty('${id}', 'sub', ${schoolId})"
            style="padding:5px 10px;background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer">
            − Sub
          </button>
        </div>
      </td>
      <td>
        <span class="inv-total-badge ${badgeCls}" id="inv-tq-${id}">
          ${totalQty}
        </span>
      </td>
      <td style="text-align:center">
        <span id="inv-sq-${id}" style="display:inline-flex;align-items:center;gap:4px;font-family:'DM Mono',monospace;font-size:13px;padding:4px 10px;border-radius:20px;background:${soldQty===0?'#f3f4f6':'#ede9fe'};${soldCls}">
          ${soldQty}
        </span>
      </td>
    </tr>`;
  }).join('');

  document.getElementById('inv-table-wrap').innerHTML = `
    <table class="inv-table">
      <thead>
        <tr>
          <th>Item Name</th>
          <th>Type</th>
          <th>Publisher</th>
          <th style="text-align:right">Price</th>
          <th>Qty <small style="font-weight:400;opacity:.8">(add/subtract)</small></th>
          <th>Total Qty <small style="font-weight:400;opacity:.8">(remaining)</small></th>
          <th style="text-align:center">Total Sold</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="margin-top:12px;padding:12px 14px;background:#f0fafa;border-radius:10px;border:1px solid #a7d7d6;display:flex;align-items:center;gap:10px;font-size:13px;color:#054f4d">
      <span style="font-size:16px">💡</span>
      <span>Enter a quantity and click <strong>+ Add</strong> to increase stock or <strong>− Sub</strong> to decrease. Total Qty is auto-deducted when a bill is generated.</span>
    </div>`;
}

// ── Update enter qty field (live, no save yet) ──
// ── Save enter qty — add or subtract ──
function invSaveEnterQty(id, action, schoolId) {
  const input = document.getElementById('inv-eq-' + id);
  const qty   = parseInt(input.value) || 0;
  if (qty <= 0) { alert('Please enter a quantity first!'); return; }
  const inv = invGetData();
  if (!inv[id]) inv[id] = { enterQty: 0, totalQty: 0, soldQty: 0 };
  if (action === 'add') {
    inv[id].totalQty = (inv[id].totalQty || 0) + qty;
  } else {
    inv[id].totalQty = Math.max(0, (inv[id].totalQty || 0) - qty);
  }
  inv[id].enterQty = qty;
  invSaveData(inv);
  // Badge update
  const totalQty = inv[id].totalQty;
  const badgeCls = totalQty === 0 ? 'empty' : totalQty <= 5 ? 'low' : 'good';
  const badge = document.getElementById('inv-tq-' + id);
  if (badge) { badge.className = 'inv-total-badge ' + badgeCls; badge.textContent = totalQty; }
  input.value = 0;
  // Stats update
  if (schoolId) invUpdateStats(schoolId);
  // Flash feedback
  input.style.borderColor = action === 'add' ? '#16a34a' : '#dc2626';
  setTimeout(() => { input.style.borderColor = ''; }, 800);
}



// ── Update stats without re-rendering table ──
function invUpdateStats(schoolId) {
  const allClasses = getClasses(schoolId);
  let rawBooks = [];
  allClasses.forEach(c => { rawBooks = rawBooks.concat(getBooks(c.id)); });
  const seen = new Set();
  const allBooks = rawBooks.filter(b => {
    if (b.bookType === 'Stationery') return false;
    const key = b.name.trim().toLowerCase() + '|' + b.price;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const inv = invGetData();
  let inStock = 0, lowStock = 0, outStock = 0;
  allBooks.forEach(b => {
    const qty = inv[String(b.id)]?.totalQty ?? 0;
    if (qty === 0)      outStock++;
    else if (qty <= 5)  lowStock++;
    else                inStock++;
  });
  document.getElementById('inv-stat-instock').textContent = inStock;
  document.getElementById('inv-stat-low').textContent     = lowStock;
  document.getElementById('inv-stat-out').textContent     = outStock;
}

// ── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectLoginModal();
  loadSchools();
});