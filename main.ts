import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline';
import crypto from 'node:crypto';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES } from './vendor/makefun-game.ts';

"use strict";

// WORDSPROUT for Node. Plain-JS-syntax TypeScript: runs under Node 22
// type stripping and Node 24. No network, no file writes.

const WORDS_RAW = "ABORIGINAL ABSOLUTELY ABSORPTION ACCEPTABLE ACCEPTANCE ACCESSIBLE ACCOMPLISH ACCORDANCE ACCOUNTER ACCOUNTERS ACCOUNTING ACCREDITED ACCURATELY ACE ACERATE ACERATED ACERATES ACOUNTER ACTIVATION ACTIVITIES ADAPTATION ADDITIONAL ADDRESSING ADJUSTABLE ADJUSTMENT ADMISSION ADMISSIONS ADOLESCENT ADVANTAGE ADVANTAGES ADVENTURE ADVENTURES ADVERTISE ADVERTISER AFFILIATE AFFILIATED AFFILIATES AFFORDABLE AFTERWARDS AGGRESSIVE AGREEMENT AGREEMENTS ALAITE ALEXANDRIA ALGORITHM ALGORITHMS ALIT ALITE ALLOCATION ALT AMAIN AMARIN AMBASSADOR AMENDMENT AMENDMENTS ANALYTICAL AND ANNOTATION ANTARCTICA ANTIBODIES APARTMENT APARTMENTS APER APERS APLACENTAL APPARENTLY APPEARANCE APPLIANCE APPLIANCES APPLICABLE APPLICANT APPLICANTS APPRECIATE APPROACHES APR ARCHITECT ARCHITECTS ARE ARTIFICIAL ASSESSMENT ASSIGNMENT ASSISTANCE ASSOCIATE ASSOCIATED ASSOCIATES ASSUMPTION ATA ATE ATMOSPHERE ATTACHMENT ATTEMPTING ATTENDANCE ATTRACTION ATTRACTIVE ATTRIBUTE ATTRIBUTES AUSTRALIA AUSTRALIAN AUTHORIZED AUTOMATION AUTOMOBILE AUTOMOTIVE BACKGROUND BAISTER BAITER BANGLADESH BANISTER BANISTERS BANKRUPTCY BANNISTER BANNISTERS BASE BASKETBALL BAST BASTE BASTER BAT BATE BATER BEHAVIORAL BELITTER BELITTLER BELITTLERS BENEFICIAL BESTIALITY BIOLOGICAL BIRMINGHAM BLACKBERRY BLITTER BOUNDARIES BRITANNICA BURLINGTON BUS BUSINESSES BUT BUTS BUTT BUTTER BUTTERIES BUTTERIEST BUTTERIS BUTTERS BUTTES BUTTS CABRIOLE CABRIOLES CABRIOLET CABRIOLETS CAITE CAL CALAITE CALAMITE CALAMITES CALAMITIES CALCULATE CALCULATED CALCULATOR CALIFORNIA CALITE CANDIDATE CANDIDATES CAPABILITY CAPRIOLING CAR CARE CARING CARIOLE CARIOLES CARIOLING CARL CARLE CARLI CARLIN CARLING CARO CAROL CAROLE CAROLI CAROLIN CAROLING CARTRIDGE CARTRIDGES CAT CATE CATEGORIES CATES CATS CERAT CERATE CERATED CERATES CHALLENGE CHALLENGED CHALLENGES CHANCELLOR CHARACTER CHARACTERS CHARITABLE CHARLESTON CHRISTIAN CHRISTIANS CHRONICLE CHRONICLES CIGARETTE CIGARETTES CINCINNATI CITE CLASSIFIED CLIT CLITE CLONE CLONES COLLEAGUE COLLEAGUES COLLECTING COLLECTION COLLECTIVE COLLECTOR COLLECTORS COLONES COLONIES COLONIZERS COLONIZES COLUMNISTS COMING COMMENTARY COMMERCIAL COMMISSION COMMITMENT COMMITTEE COMMITTEES COMPARABLE COMPARISON COMPATIBLE COMPETING COMPING COMPLAINT COMPLAINTS COMPLEMENT COMPLETELY COMPLETING COMPLETION COMPLEXITY COMPLIANCE COMPOING COMPONENT COMPONENTS COMPOSING COMPOSTING COMPRESSED COMPROMISE COMPTING CON CONCEPTUAL CONCERNING CONCLUSION CONDITION CONDITIONS CONDUCTING CONE CONER CONES CONFERENCE CONFIDENCE CONFIGURE CONFIGURED CONNECTING CONNECTION CONNECTOR CONNECTORS CONS CONSIDERED CONSISTENT CONSISTING CONSORTIUM CONSPIRACY CONSTANTLY CONSTITUTE CONSTRAINT CONSULTANT CONSULTING CONTACTING CONTAINER CONTAINERS CONTAINING CONTE CONTER CONTINUING CONTINUITY CONTINUOUS CONTRACTOR CONTRIBUTE CONTROLLED CONTROLLER CONVENIENT CONVENTION CONVERSION CONVICTION COORDINATE COPING COPYRIGHT COPYRIGHTS CORONAE CORONALE CORONALED CORONALLED CORONE CORRECTION CORRUPTION COS COUNSELING COUNTER COURIER COURTER COURTIER COURTIERLY COURTIERY COUTER CRATE CRATED CRATES CREATIVITY CRONE CUMULATIVE CURRENCIES CURRICULUM CUSTOMIZE CUSTOMIZED DECORATING DECORATIVE DEFINITELY DEFINITION DELEGATION DELIVERING DEMOCRATIC DEPARTMENT DEPENDENCE DEPLOYMENT DEPRESSION DESCENDING DESCRIBING DESIGNATED DETERMINE DETERMINED DETERMINES DEVELOPER DEVELOPERS DEVELOPING DIAGNOSTIC DICTIONARY DIFFERENCE DIFFICULT DIFFICULTY DIMENSION DIMENSIONS DIRECTION DIRECTIONS DISABILITY DISCIPLINE DISCLAIMER DISCLOSURE DISCOUNTED DISCOVERED DISCRETION DISCUSSING DISCUSSION DISPATCHED DISPLAYING DISTRIBUTE DOCUMENTED DOWNLOADED EARTHQUAKE EAT ECOLOGICAL EDITORIAL EDITORIALS EFFICIENCY ELECTION ELECTIONS ELECTRICAL ELECTRONIC ELEMENTARY EMACERATE EMACERATED EMIGRATE EMIGRATED EMIGRATES EMIRATE EMIRATES EMPLOYMENT ENCOURAGE ENCOURAGED ENCOURAGES ENCRYPTION ENDANGERED ENGAGEMENT ENROLLMENT ENTERPRISE EQUIVALENT ERA ERAT ESPECIALLY ESSENTIAL ESSENTIALS ESTIMATION EVALUATING EVALUATION EVENTUALLY EVERYTHING EVERYWHERE EVOLUTION EXCELLENCE EXCEPTION EXCEPTIONS EXCITEMENT EXECUTIVE EXECUTIVES EXHIBITION EXPERIENCE EXPERIMENT EXPIRATION EXPLAINING EXPLICITLY EXPRESSION EXTENSION EXTENSIONS EXTRACTION FACILITATE FACILITIES FEDERATION FELLOWSHIP FOG FOGE FORGE FORGET FORGETT FORGETTE FORGETTER FORGETTERS FORGETTERY FORMATTING FORWARDING FOUNDATION FRAGRANCE FRAGRANCES FREQUENTLY FRIENDSHIP FUNCTIONAL GAES GAS GASES GASSES GENERATING GENERATION GENERATOR GENERATORS GEOGRAPHIC GEOLOGICAL GIRLFRIEND GLASSES GLASSIES GLASSINES GLASSINESS GNOSTOLOGY GOVERNANCE GOVERNMENT GRADUATION GREENHOUSE GUARANTEE GUARANTEED GUARANTEES GUIDELINES HARASSMENT HEADPHONES HEALTHCARE HELICOPTER HIGHLIGHT HIGHLIGHTS HISTORICAL HORIZONTAL HOUSEHOLD HOUSEHOLDS HOUSEWARES HOUSEWIVES HUMANITIES HYPOTHESIS ICE ICES IDENTIFIED IDENTIFIER IDENTIFIES IMMIGRANTS IMMUNOLOGY IMPORTANCE IMPOSSIBLE IMPRESSION IMPRESSIVE INCENTIVE INCENTIVES INCOMPLETE INCREASING INCREDIBLE INDICATING INDICATION INDICATOR INDICATORS INDIGENOUS INDIVIDUAL INDONESIA INDONESIAN INDUSTRIAL INDUSTRIES INFECTION INFECTIONS INFECTIOUS INFLUENCE INFLUENCED INFLUENCES ING INITIATIVE INNOVATION INNOVATIVE INSPECTION INSTALLING INSTITUTE INSTITUTES INSTRUCTOR INSTRUMENT INSULATION INTEGRATE INTEGRATED INTERESTED INTERFACE INTERFACES INTERNSHIP INTERSTATE INTERVIEW INTERVIEWS INTRODUCE INTRODUCED INTRODUCES INVESTMENT INVITATION IRATE IRRIGATION ITS JOURNALISM JOURNALIST KILOMETERS LABORATORY LACE LACET LAET LANDSCAPE LANDSCAPES LAT LAUDERDALE LEADERSHIP LEGITIMATE LET LIE LIER LIKELIHOOD LIMITATION LIMOUSINES LINE LIT LITE LITER LITERATURE LITIGATION LITTER LOG LOGY LONE LOUISVILLE LUXEMBOURG MACARON MACARONI MACARONIC MACARONICS MACARONIES MACARONIS MACARONISM MACERATE MACERATED MACERATER MACERATERS MACERATES MACRO MACRON MADAGASCAR MAIN MAINSTREAM MAINTAINED MAN MANAGEMENT MANCHESTER MAR MARO MEANINGFUL MECHANICAL MECHANISM MECHANISMS MEDICATION MEDITATION MEMBERSHIP METABOLISM MICROPHONE MIGRATE MIGRATED MIGRATES MILLENNIUM MIN MINISTRIES MIRATE MODERATOR MODERATORS MONITORING MONTGOMERY MOTIVATION MOTORCYCLE MOZAMBIQUE MULTIMEDIA MYSTERIOUS NATIONALLY NATIONWIDE NAVIGATION NETWORKING NEWSLETTER NEWSPAPER NEWSPAPERS NOMINATION NOOLOGY NOSOLOGY NOSTOLOGY OBITUARIES OBJECTIVE OBJECTIVES OBLIGATION OCCASIONAL OCCUPATION OCCURRENCE OFFICIALLY OLOGY ONE ONER ONES ONS OOLOGY OPERATION OPERATIONS OPING OPPOSITION ORGANIZING ORIGINALLY OUR OUT OUTER OUTR PAC PACE PAD PAIN PAINE PAINED PALATINATE PAN PAND PANE PANED PAPER PAPERBACK PAPERBACKS PAPERS PARAGRAPH PARAGRAPHS PARAMETER PARAMETERS PARLIAMENT PARTICULAR PASSENGER PASSENGERS PAT PATA PATIA PATIN PATINA PATINAE PATINAED PATINATE PATINATED PATINE PATINED PAUPER PAUPERIS PAUPERISE PAUPERISED PAUPERISER PAUPERS PEAKING PEIN PEKIN PEKING PEN PER PERCENTAGE PERCEPTION PERFORMING PERIPHERAL PERMISSION PERS PERSISTENT PERSONALLY PETERSBURG PHARMACIES PHENOMENON PHILOSOPHY PHOTOGRAPH PHYSICALLY PHYSICIAN PHYSICIANS PHYSIOLOGY PIC PICE PIE PIED PIES PIG PIING PILING PIN PINE PINED PING PISE PIT PITS PLACE PLACENT PLACENTA PLACENTAE PLACENTAL PLACENTATE PLACET PLATINATE PLATINATED POLS POLY POLYPHONIC POLYPOROUS POLYPORUS POLYPOUS POLYPS POLYPUS POLYS POPULARITY POPULATION POR PORION PORIONS PORT PORTIO PORTION PORTIONERS PORTIONES PORTIONS PORTO PORTUGUESE POS POSE POSER POSSESSION POSTER POSTERN POT POTE POTER PRE PREDICTION PREFERENCE PRES PRESCRIBED PRESENTING PREVENTING PREVENTION PREVIOUSLY PRICE PRICES PRIE PRIES PRIG PRINCE PRINCES PRINCESS PRINCESSE PRINCESSES PRINCIPLE PRINCIPLES PRINE PRIO PRION PRIORITIES PRISE PRIVILEGE PRIVILEGES PRO PROCEDURE PROCEDURES PROCEEDING PROCESSING PROCESSOR PROCESSORS PRODUCTION PRODUCTIVE PROFESSION PROGRAMME PROGRAMMER PROGRAMMES PROHIBITED PROJECTION PROJECTOR PROJECTORS PROMOTION PROMOTIONS PRON PROPERTIES PROPORTION PROSTERN PROSTERNA PROSTERNAL PROTE PROTECTING PROTECTION PROTECTIVE PROTEI PROTEID PROTEIDA PROTEIDAE PROTEIDE PROTELIDAE PROVIDENCE PROVINCIAL PROVISION PROVISIONS PSYCHIATRY PSYCHOLOGY PTS PUBLISHER PUBLISHERS PUBLISHING PUNISHMENT PURCHASING QUALIFYING QUANTITIES QUOTATIONS RAT RATE RATED RATES RATS REASONABLE REASONABLY RECIPIENT RECIPIENTS RECOGNISED RECOGNIZE RECOGNIZED RECOMMEND RECOMMENDS RECORDING RECORDINGS RECREATION RECRUITING REDUCTION REDUCTIONS REEMIGRATE REFERENCE REFERENCED REFERENCES REFLECTION REGARDLESS REGISTERED REGRESSION REGULATION REGULATORY RELATIVELY RELAXATION RELOCATION REMARKABLE REMEMBERED REMIGRATE REMIGRATED REMIGRATES REPOSITORY REPRESENT REPRESENTS REPRODUCE REPRODUCED REPUBLICAN REPUTATION REQUESTING RES RESEARCHER RESISTANCE RESOLUTION RESPECTIVE RESPONDENT RESPONDING RESTAURANT RESTRICTED RETIREMENT REVELATION REVOLUTION RICE RICES RICHARDSON RIO RISE RON RONE SACRAMENTO SCHEDULING SCIENTIFIC SCIENTIST SCIENTISTS SECURITIES SELECTION SELECTIONS SEPARATELY SEPARATION SETTLEMENT SIC SICE SICKLE SICKLES SICKLESS SICLE SIE SIG SIGNATURE SIGNATURES SIMPLIFIED SIMULATION SIN SIT SITUATION SITUATIONS SLINE SOUNDTRACK SPARINGLY SPARKINGLY SPARRINGLY SPEAKING SPECIALIST SPECIALLY SPIED SPIG SPILING SPIN SPINE SPINED SPIRALING SPIRALLING SPIRING SPIRIT SPIRITOUS SPIRITS SPIRITUOUS SPIRITUS SPIRLING SPIRT SPIRTS SPIT SPITS SPLINE SPLINED SPLINTED SPLINTERD SPLINTERED SPRIG SPRING SPRINGLY SPRINGY SPRIT SPRITS STATEMENT STATEMENTS STATIONERY STATISTICS STICKLE STICKLES STICKLESS STOPING STOPPING STRATEGIES STRENGTHEN STRICKLE STRICKLES STRICKLESS STROPPING STROPPINGS STRUCTURAL STRUCTURE STRUCTURED STRUCTURES SUBJECTIVE SUBMISSION SUBMITTING SUBSCRIBE SUBSCRIBER SUBSECTION SUBSEQUENT SUBSIDIARY SUBSTANCE SUBSTANCES SUBSTITUTE SUCCESSFUL SUFFICIENT SUGGESTING SUGGESTION SUNGLASSES SUPERVISOR SUPPLEMENT SUPPORTERS SUPPORTING SURPRISE SURPRISER SURPRISERS SURPRISING SURROUNDED SUSPENSION SYSTEMATIC TAMARIN TAMARIND TAMARINDS TAMARINDUS TAMARINS TECHNICIAN TECHNIQUE TECHNIQUES TECHNOLOGY TELEVISION TERRORIST TERRORISTS THEMSELVES THEREAFTER THOROUGHLY THREATENED THROUGHOUT THUMBNAIL THUMBNAILS TOPING TOPPING TOURNAMENT TRADEMARK TRADEMARKS TRADITION TRADITIONS TRANSCRIPT TRANSITION TRANSLATE TRANSLATED TRANSLATOR TRAVELING TRAVELLING TREATMENT TREATMENTS TREMENDOUS ULTIMATELY UNDERLYING UNDERSTAND UNDERSTOOD UNDERTAKE UNDERTAKEN UNEXPECTED UNIVERSITY UNSPEAKING UPRISE UPRISER URPRISER USPEAKING VALIDATION VALUATION VARIATION VARIATIONS VEGETABLE VEGETABLES VEGETARIAN VEGETATION VETERINARY VIETNAMESE VIOLATION VIOLATIONS VISIBILITY VOCABULARY VOCATIONAL VOLKSWAGEN VOLLEYBALL VOLUNTEER VOLUNTEERS VULNERABLE WALLPAPER WALLPAPERS WARRANTIES WASHINGTON WATERPROOF WELLINGTON WIDESPREAD WILDERNESS WITHDRAWAL YUGOSLAVIA";
const COMMON_RAW = "ABORIGINAL ABSOLUTELY ABSORPTION ACCEPTABLE ACCEPTANCE ACCESSIBLE ACCOMPLISH ACCORDANCE ACCOUNTING ACCREDITED ACCURATELY ACE ACTIVATION ACTIVITIES ADAPTATION ADDITIONAL ADDRESSING ADJUSTABLE ADJUSTMENT ADMISSION ADMISSIONS ADOLESCENT ADVANTAGE ADVANTAGES ADVENTURE ADVENTURES ADVERTISE ADVERTISER AFFILIATE AFFILIATED AFFILIATES AFFORDABLE AFTERWARDS AGGRESSIVE AGREEMENT AGREEMENTS ALEXANDRIA ALGORITHM ALGORITHMS ALLOCATION ALT AMBASSADOR AMENDMENT AMENDMENTS ANALYTICAL AND ANNOTATION ANTARCTICA ANTIBODIES APARTMENT APARTMENTS APPARENTLY APPEARANCE APPLIANCE APPLIANCES APPLICABLE APPLICANT APPLICANTS APPRECIATE APPROACHES APR ARCHITECT ARCHITECTS ARE ARTIFICIAL ASSESSMENT ASSIGNMENT ASSISTANCE ASSOCIATE ASSOCIATED ASSOCIATES ASSUMPTION ATA ATE ATMOSPHERE ATTACHMENT ATTEMPTING ATTENDANCE ATTRACTION ATTRACTIVE ATTRIBUTE ATTRIBUTES AUSTRALIA AUSTRALIAN AUTHORIZED AUTOMATION AUTOMOBILE AUTOMOTIVE BACKGROUND BANGLADESH BANKRUPTCY BASE BASKETBALL BAT BEHAVIORAL BENEFICIAL BESTIALITY BIOLOGICAL BIRMINGHAM BLACKBERRY BOUNDARIES BRITANNICA BURLINGTON BUS BUSINESSES BUT BUTT BUTTER BUTTS CAL CALCULATE CALCULATED CALCULATOR CALIFORNIA CANDIDATE CANDIDATES CAPABILITY CAR CARE CARING CARL CAROL CARTRIDGE CARTRIDGES CAT CATEGORIES CATS CHALLENGE CHALLENGED CHALLENGES CHANCELLOR CHARACTER CHARACTERS CHARITABLE CHARLESTON CHRISTIAN CHRISTIANS CHRONICLE CHRONICLES CIGARETTE CIGARETTES CINCINNATI CITE CLASSIFIED CLONE COLLEAGUE COLLEAGUES COLLECTING COLLECTION COLLECTIVE COLLECTOR COLLECTORS COLUMNISTS COMING COMMENTARY COMMERCIAL COMMISSION COMMITMENT COMMITTEE COMMITTEES COMPARABLE COMPARISON COMPATIBLE COMPETING COMPLAINT COMPLAINTS COMPLEMENT COMPLETELY COMPLETING COMPLETION COMPLEXITY COMPLIANCE COMPONENT COMPONENTS COMPRESSED COMPROMISE CON CONCEPTUAL CONCERNING CONCLUSION CONDITION CONDITIONS CONDUCTING CONFERENCE CONFIDENCE CONFIGURE CONFIGURED CONNECTING CONNECTION CONNECTOR CONNECTORS CONS CONSIDERED CONSISTENT CONSISTING CONSORTIUM CONSPIRACY CONSTANTLY CONSTITUTE CONSTRAINT CONSULTANT CONSULTING CONTACTING CONTAINER CONTAINERS CONTAINING CONTINUING CONTINUITY CONTINUOUS CONTRACTOR CONTRIBUTE CONTROLLED CONTROLLER CONVENIENT CONVENTION CONVERSION CONVICTION COORDINATE COPYRIGHT COPYRIGHTS CORRECTION CORRUPTION COS COUNSELING COUNTER COURIER CREATIVITY CUMULATIVE CURRENCIES CURRICULUM CUSTOMIZE CUSTOMIZED DECORATING DECORATIVE DEFINITELY DEFINITION DELEGATION DELIVERING DEMOCRATIC DEPARTMENT DEPENDENCE DEPLOYMENT DEPRESSION DESCENDING DESCRIBING DESIGNATED DETERMINE DETERMINED DETERMINES DEVELOPER DEVELOPERS DEVELOPING DIAGNOSTIC DICTIONARY DIFFERENCE DIFFICULT DIFFICULTY DIMENSION DIMENSIONS DIRECTION DIRECTIONS DISABILITY DISCIPLINE DISCLAIMER DISCLOSURE DISCOUNTED DISCOVERED DISCRETION DISCUSSING DISCUSSION DISPATCHED DISPLAYING DISTRIBUTE DOCUMENTED DOWNLOADED EARTHQUAKE EAT ECOLOGICAL EDITORIAL EDITORIALS EFFICIENCY ELECTION ELECTIONS ELECTRICAL ELECTRONIC ELEMENTARY EMIRATES EMPLOYMENT ENCOURAGE ENCOURAGED ENCOURAGES ENCRYPTION ENDANGERED ENGAGEMENT ENROLLMENT ENTERPRISE EQUIVALENT ERA ESPECIALLY ESSENTIAL ESSENTIALS ESTIMATION EVALUATING EVALUATION EVENTUALLY EVERYTHING EVERYWHERE EVOLUTION EXCELLENCE EXCEPTION EXCEPTIONS EXCITEMENT EXECUTIVE EXECUTIVES EXHIBITION EXPERIENCE EXPERIMENT EXPIRATION EXPLAINING EXPLICITLY EXPRESSION EXTENSION EXTENSIONS EXTRACTION FACILITATE FACILITIES FEDERATION FELLOWSHIP FOG FORGE FORGET FORMATTING FORWARDING FOUNDATION FRAGRANCE FRAGRANCES FREQUENTLY FRIENDSHIP FUNCTIONAL GAS GENERATING GENERATION GENERATOR GENERATORS GEOGRAPHIC GEOLOGICAL GIRLFRIEND GLASSES GOVERNANCE GOVERNMENT GRADUATION GREENHOUSE GUARANTEE GUARANTEED GUARANTEES GUIDELINES HARASSMENT HEADPHONES HEALTHCARE HELICOPTER HIGHLIGHT HIGHLIGHTS HISTORICAL HORIZONTAL HOUSEHOLD HOUSEHOLDS HOUSEWARES HOUSEWIVES HUMANITIES HYPOTHESIS ICE IDENTIFIED IDENTIFIER IDENTIFIES IMMIGRANTS IMMUNOLOGY IMPORTANCE IMPOSSIBLE IMPRESSION IMPRESSIVE INCENTIVE INCENTIVES INCOMPLETE INCREASING INCREDIBLE INDICATING INDICATION INDICATOR INDICATORS INDIGENOUS INDIVIDUAL INDONESIA INDONESIAN INDUSTRIAL INDUSTRIES INFECTION INFECTIONS INFECTIOUS INFLUENCE INFLUENCED INFLUENCES ING INITIATIVE INNOVATION INNOVATIVE INSPECTION INSTALLING INSTITUTE INSTITUTES INSTRUCTOR INSTRUMENT INSULATION INTEGRATE INTEGRATED INTERESTED INTERFACE INTERFACES INTERNSHIP INTERSTATE INTERVIEW INTERVIEWS INTRODUCE INTRODUCED INTRODUCES INVESTMENT INVITATION IRRIGATION ITS JOURNALISM JOURNALIST KILOMETERS LABORATORY LACE LANDSCAPE LANDSCAPES LAT LAUDERDALE LEADERSHIP LEGITIMATE LET LIE LIKELIHOOD LIMITATION LIMOUSINES LINE LIT LITE LITERATURE LITIGATION LOG LONE LOUISVILLE LUXEMBOURG MACRO MADAGASCAR MAIN MAINSTREAM MAINTAINED MAN MANAGEMENT MANCHESTER MAR MEANINGFUL MECHANICAL MECHANISM MECHANISMS MEDICATION MEDITATION MEMBERSHIP METABOLISM MICROPHONE MILLENNIUM MIN MINISTRIES MODERATOR MODERATORS MONITORING MONTGOMERY MOTIVATION MOTORCYCLE MOZAMBIQUE MULTIMEDIA MYSTERIOUS NATIONALLY NATIONWIDE NAVIGATION NETWORKING NEWSLETTER NEWSPAPER NEWSPAPERS NOMINATION OBITUARIES OBJECTIVE OBJECTIVES OBLIGATION OCCASIONAL OCCUPATION OCCURRENCE OFFICIALLY ONE ONES ONS OPERATION OPERATIONS OPPOSITION ORGANIZING ORIGINALLY OUR OUT OUTER PAC PACE PAD PAIN PAN PAPER PAPERBACK PAPERBACKS PAPERS PARAGRAPH PARAGRAPHS PARAMETER PARAMETERS PARLIAMENT PARTICULAR PASSENGER PASSENGERS PAT PEN PER PERCENTAGE PERCEPTION PERFORMING PERIPHERAL PERMISSION PERSISTENT PERSONALLY PETERSBURG PHARMACIES PHENOMENON PHILOSOPHY PHOTOGRAPH PHYSICALLY PHYSICIAN PHYSICIANS PHYSIOLOGY PIC PIE PIG PIN PINE PING PIT PLACE POLY POLYPHONIC POPULARITY POPULATION POR PORT PORTION PORTIONS PORTUGUESE POS POSE POSSESSION POSTER POT PRE PREDICTION PREFERENCE PRESCRIBED PRESENTING PREVENTING PREVENTION PREVIOUSLY PRICE PRICES PRINCE PRINCESS PRINCIPLE PRINCIPLES PRIORITIES PRIVILEGE PRIVILEGES PRO PROCEDURE PROCEDURES PROCEEDING PROCESSING PROCESSOR PROCESSORS PRODUCTION PRODUCTIVE PROFESSION PROGRAMME PROGRAMMER PROGRAMMES PROHIBITED PROJECTION PROJECTOR PROJECTORS PROMOTION PROMOTIONS PROPERTIES PROPORTION PROTECTING PROTECTION PROTECTIVE PROVIDENCE PROVINCIAL PROVISION PROVISIONS PSYCHIATRY PSYCHOLOGY PTS PUBLISHER PUBLISHERS PUBLISHING PUNISHMENT PURCHASING QUALIFYING QUANTITIES QUOTATIONS RAT RATE RATED RATES RATS REASONABLE REASONABLY RECIPIENT RECIPIENTS RECOGNISED RECOGNIZE RECOGNIZED RECOMMEND RECOMMENDS RECORDING RECORDINGS RECREATION RECRUITING REDUCTION REDUCTIONS REFERENCE REFERENCED REFERENCES REFLECTION REGARDLESS REGISTERED REGRESSION REGULATION REGULATORY RELATIVELY RELAXATION RELOCATION REMARKABLE REMEMBERED REPOSITORY REPRESENT REPRESENTS REPRODUCE REPRODUCED REPUBLICAN REPUTATION REQUESTING RES RESEARCHER RESISTANCE RESOLUTION RESPECTIVE RESPONDENT RESPONDING RESTAURANT RESTRICTED RETIREMENT REVELATION REVOLUTION RICE RICHARDSON RIO RISE RON SACRAMENTO SCHEDULING SCIENTIFIC SCIENTIST SCIENTISTS SECURITIES SELECTION SELECTIONS SEPARATELY SEPARATION SETTLEMENT SIC SIE SIG SIGNATURE SIGNATURES SIMPLIFIED SIMULATION SIN SIT SITUATION SITUATIONS SOUNDTRACK SPEAKING SPECIALIST SPECIALLY SPIN SPINE SPIRIT SPIRITS SPRING STATEMENT STATEMENTS STATIONERY STATISTICS STOPPING STRATEGIES STRENGTHEN STRUCTURAL STRUCTURE STRUCTURED STRUCTURES SUBJECTIVE SUBMISSION SUBMITTING SUBSCRIBE SUBSCRIBER SUBSECTION SUBSEQUENT SUBSIDIARY SUBSTANCE SUBSTANCES SUBSTITUTE SUCCESSFUL SUFFICIENT SUGGESTING SUGGESTION SUNGLASSES SUPERVISOR SUPPLEMENT SUPPORTERS SUPPORTING SURPRISE SURPRISING SURROUNDED SUSPENSION SYSTEMATIC TECHNICIAN TECHNIQUE TECHNIQUES TECHNOLOGY TELEVISION TERRORIST TERRORISTS THEMSELVES THEREAFTER THOROUGHLY THREATENED THROUGHOUT THUMBNAIL THUMBNAILS TOURNAMENT TRADEMARK TRADEMARKS TRADITION TRADITIONS TRANSCRIPT TRANSITION TRANSLATE TRANSLATED TRANSLATOR TRAVELING TRAVELLING TREATMENT TREATMENTS TREMENDOUS ULTIMATELY UNDERLYING UNDERSTAND UNDERSTOOD UNDERTAKE UNDERTAKEN UNEXPECTED UNIVERSITY VALIDATION VALUATION VARIATION VARIATIONS VEGETABLE VEGETABLES VEGETARIAN VEGETATION VETERINARY VIETNAMESE VIOLATION VIOLATIONS VISIBILITY VOCABULARY VOCATIONAL VOLKSWAGEN VOLLEYBALL VOLUNTEER VOLUNTEERS VULNERABLE WALLPAPER WALLPAPERS WARRANTIES WASHINGTON WATERPROOF WELLINGTON WIDESPREAD WILDERNESS WITHDRAWAL YUGOSLAVIA";

const SproutCore = (function () {
  var WORDS = new Set(WORDS_RAW.split(" ").filter(Boolean));
  var COMMON = new Set(COMMON_RAW.split(" ").filter(Boolean));

  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var LETTER_VALUES = {
    A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8,
    K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
    U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10
  };
  var WEIGHTS = {
    A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1,
    K: 1, L: 4, M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6,
    U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1
  };
  var NASTY = { J: true, Q: true, X: true, Z: true, K: true, V: true };

  var SEEDS = ("CAT CAR POT PIG BUS RAT BAT ICE FOG GAS LET LIE LIT LOG MAN MAR ONE OUR OUT " +
    "PAD PAN PAT PEN PER PIE PIN PIT POR POS PRE PRO").split(" ");

  function letterValue(letter) {
    return LETTER_VALUES[String(letter).toUpperCase()] || 0;
  }

  function isWord(word) {
    return WORDS.has(String(word).toUpperCase());
  }

  function placementOptions(word, letter) {
    var out = [];
    var w = String(word).toUpperCase();
    var l = String(letter).toUpperCase();
    if (l.length !== 1) return out;
    for (var i = 0; i <= w.length; i++) {
      var candidate = w.slice(0, i) + l + w.slice(i);
      if (WORDS.has(candidate)) out.push({ position: i, word: candidate });
    }
    return out;
  }

  function validPlacements(word, letter) {
    return placementOptions(word, letter).map(function (o) { return o.word; });
  }

  function growthLetters(word) {
    var w = String(word).toUpperCase();
    var out = [];
    for (var i = 0; i < ALPHABET.length; i++) {
      if (placementOptions(w, ALPHABET[i]).length > 0) out.push(ALPHABET[i]);
    }
    return out;
  }

  function weightedLetter(rng, wordLength) {
    var total = 0;
    var i, l, weight;
    for (i = 0; i < ALPHABET.length; i++) {
      l = ALPHABET[i];
      weight = WEIGHTS[l];
      if (wordLength >= 7 && NASTY[l]) weight *= 2;
      total += weight;
    }
    var r = rng() * total;
    for (i = 0; i < ALPHABET.length; i++) {
      l = ALPHABET[i];
      weight = WEIGHTS[l];
      if (wordLength >= 7 && NASTY[l]) weight *= 2;
      r -= weight;
      if (r < 0) return l;
    }
    return "E";
  }

  function nextDeal(word, rng) {
    var w = String(word).toUpperCase();
    var growth = growthLetters(w);
    var chance = w.length <= 4 ? 0.70 : (w.length <= 6 ? 0.60 : 0.50);
    var roll = rng();
    if (growth.length > 0 && roll < chance) {
      // Conditional on roll < chance, roll/chance is uniform on [0, 1),
      // so this is a uniform draw from the growth letters.
      var pick = Math.floor((roll / chance) * growth.length);
      if (pick < 0) pick = 0;
      if (pick >= growth.length) pick = growth.length - 1;
      return growth[pick];
    }
    return weightedLetter(rng, w.length);
  }

  function rankFor(score) {
    if (score < 100) return "Seedling";
    if (score < 250) return "Sprout";
    if (score < 450) return "Bloom";
    if (score < 700) return "Wordtree";
    return "Grand Wordtree";
  }

  function checkWither(state) {
    if (state.status !== "playing") return;
    if (state.dealt && state.tokens <= 0 && placementOptions(state.word, state.dealt).length === 0) {
      state.status = "withered";
    }
  }

  function createGame(rng, seedWord) {
    if (typeof rng !== "function") throw new Error("createGame needs an RNG function");
    var start;
    if (seedWord) {
      start = String(seedWord).toUpperCase();
    } else {
      var pick = Math.floor(rng() * SEEDS.length);
      start = SEEDS[Math.max(0, Math.min(SEEDS.length - 1, pick))];
    }
    if (SEEDS.indexOf(start) === -1) start = "CAT";

    var game = {
      rng: rng,
      word: start,
      score: 0,
      streak: 0,
      tokens: 3,
      growths: 0,
      chain: [start],
      dealt: null,
      status: "playing",
      lastGrowth: null,

      growthLetters: function () {
        return growthLetters(this.word);
      },
      placements: function () {
        if (!this.dealt) return [];
        return placementOptions(this.word, this.dealt);
      },
      deal: function () {
        if (this.status !== "playing") return null;
        this.dealt = nextDeal(this.word, this.rng);
        checkWither(this);
        return this.dealt;
      },
      tryInsert: function (position) {
        if (this.status !== "playing") return { ok: false, reason: "over" };
        if (!this.dealt) return { ok: false, reason: "no-tile" };
        var pos = Number(position);
        if (!isFinite(pos) || pos < 0 || pos > this.word.length || Math.floor(pos) !== pos) {
          return { ok: false, reason: "position" };
        }
        var attempted = this.word.slice(0, pos) + this.dealt + this.word.slice(pos);
        if (!WORDS.has(attempted)) {
          return { ok: false, reason: "not-word", attempted: attempted, position: pos };
        }
        return grow(this, pos);
      },
      tryWord: function (typed) {
        if (this.status !== "playing") return { ok: false, reason: "over" };
        if (!this.dealt) return { ok: false, reason: "no-tile" };
        var attempt = String(typed == null ? "" : typed).toUpperCase().replace(/\s+/g, "");
        if (attempt.length !== this.word.length + 1) {
          return { ok: false, reason: "shape", attempted: attempt };
        }
        var positions = [];
        for (var i = 0; i <= this.word.length; i++) {
          if (this.word.slice(0, i) + this.dealt + this.word.slice(i) === attempt) positions.push(i);
        }
        if (positions.length === 0) {
          return { ok: false, reason: "shape", attempted: attempt };
        }
        if (!WORDS.has(attempt)) {
          return { ok: false, reason: "not-word", attempted: attempt };
        }
        return grow(this, positions[0]);
      },
      compost: function () {
        if (this.status !== "playing") return { ok: false, reason: "over" };
        if (this.tokens <= 0) return { ok: false, reason: "no-tokens" };
        var burned = this.dealt;
        this.tokens -= 1;
        this.streak = 0;
        this.dealt = nextDeal(this.word, this.rng);
        checkWither(this);
        return {
          ok: true,
          burned: burned,
          dealt: this.dealt,
          tokens: this.tokens,
          status: this.status,
          gameOver: this.status !== "playing"
        };
      }
    };

    function grow(state, position) {
      var tile = state.dealt;
      var grown = state.word.slice(0, position) + tile + state.word.slice(position);
      var nextStreak = state.streak + 1;
      var points = letterValue(tile) * grown.length + 5 * nextStreak;
      var regainedToken = false;

      state.streak = nextStreak;
      state.score += points;
      state.growths += 1;
      if (state.growths % 4 === 0 && state.tokens < 3) {
        state.tokens += 1;
        regainedToken = true;
      }
      state.word = grown;
      state.chain.push(grown);
      state.lastGrowth = { position: position, points: points, word: grown };

      if (grown.length >= 10) {
        state.score += 250;
        state.status = "bloom";
        state.dealt = null;
        return {
          ok: true,
          word: grown,
          points: points,
          bonus: 250,
          streak: state.streak,
          score: state.score,
          tokens: state.tokens,
          regainedToken: regainedToken,
          status: "bloom",
          fullBloom: true
        };
      }

      state.dealt = nextDeal(state.word, state.rng);
      checkWither(state);
      return {
        ok: true,
        word: grown,
        points: points,
        bonus: 0,
        streak: state.streak,
        score: state.score,
        tokens: state.tokens,
        regainedToken: regainedToken,
        status: state.status,
        fullBloom: false,
        dealt: state.dealt
      };
    }

    game.deal();
    return game;
  }

  return {
    WORDS: WORDS,
    COMMON: COMMON,
    SEEDS: SEEDS,
    LETTER_VALUES: LETTER_VALUES,
    letterValue: letterValue,
    isWord: isWord,
    placementOptions: placementOptions,
    validPlacements: validPlacements,
    growthLetters: growthLetters,
    nextDeal: nextDeal,
    rankFor: rankFor,
    createGame: createGame
  };
})();

// ---------------------------------------------------------------------------
// CLI, RNG and game runner
// ---------------------------------------------------------------------------

const LCG_MODULUS = 2147483648;

function makeLcg(seed) {
  var n = Number(seed);
  if (!isFinite(n)) n = 20261204;
  var state = BigInt(Math.floor(Math.abs(n))) % 2147483648n;
  return function () {
    state = (state * 1103515245n + 12345n) % 2147483648n;
    return Number(state) / LCG_MODULUS;
  };
}

function randomSeed() {
  var bytes = crypto.randomBytes(4);
  return bytes.readUInt32BE(0) % LCG_MODULUS;
}

function parseArgs(argv) {
  var opts = { demo: false, seed: null };
  for (var i = 0; i < argv.length; i++) {
    var arg = argv[i];
    if (arg === "--demo") {
      opts.demo = true;
    } else if (arg === "--seed" && i + 1 < argv.length) {
      var nextValue = parseInt(argv[i + 1], 10);
      if (isFinite(nextValue)) opts.seed = Math.abs(nextValue);
      i++;
    } else if (arg.indexOf("--seed=") === 0) {
      var inlineValue = parseInt(arg.slice(7), 10);
      if (isFinite(inlineValue)) opts.seed = Math.abs(inlineValue);
    }
  }
  return opts;
}

function pad2(value) {
  var text = String(value);
  return text.length < 2 ? "0" + text : text;
}

function spaced(word) {
  return String(word).split("").join(" ");
}

function pickBotMove(game) {
  var options = game.placements().slice();
  var insertedValue = SproutCore.letterValue(game.dealt);
  options.sort(function (a, b) {
    var aCommon = SproutCore.COMMON.has(a.word) ? 0 : 1;
    var bCommon = SproutCore.COMMON.has(b.word) ? 0 : 1;
    if (aCommon !== bCommon) return aCommon - bCommon;

    var aGrowth = SproutCore.growthLetters(a.word).length;
    var bGrowth = SproutCore.growthLetters(b.word).length;
    if (aGrowth !== bGrowth) return bGrowth - aGrowth;

    var aValue = insertedValue;
    var bValue = insertedValue;
    if (aValue !== bValue) return bValue - aValue;

    return a.position - b.position;
  });
  return options[0];
}

function finalSummary(game, lead) {
  console.log("");
  console.log("------------------------------------------------------------");
  console.log(lead);
  console.log("Growth chain: " + game.chain.join(" -> "));
  console.log("Final score: " + game.score);
  console.log("Rank: " + SproutCore.rankFor(game.score));
  console.log("------------------------------------------------------------");
}

function growthLine(turn, before, tile, result, game, regained) {
  var value = SproutCore.letterValue(tile);
  var breakdown = value + "x" + result.word.length + " + " + (5 * result.streak) + " streak bonus";
  var pointsText = "+" + result.points + " pts (" + breakdown + ")";
  if (result.bonus) pointsText += " +" + result.bonus + " FULL BLOOM BONUS";
  var extra = regained ? " | +1 compost sprouted!" : "";
  console.log("[" + pad2(turn) + "] tile " + tile + " | " + before + " + " + tile + " -> " +
    result.word + " | " + pointsText + " | score " + game.score +
    " | streak " + game.streak + " | compost " + game.tokens + "/3" + extra);
}

function runDemo(seed) {
  console.log("============================================================");
  console.log(" WORDSPROUT :: Grow the word. Don't break it.");
  console.log("============================================================");
  console.log("Rules: keep a garden word after every insertion; compost weeds; 10 letters = FULL BLOOM.");
  console.log("Mode: deterministic demo | seed " + seed + " | start CAT");
  console.log("");

  var game = SproutCore.createGame(makeLcg(seed), "CAT");
  var turn = 0;

  while (game.status === "playing" && turn < 100) {
    turn++;
    var tile = game.dealt;
    var options = game.placements();

    if (options.length === 0) {
      if (game.tokens > 0) {
        var beforeCompost = game.word;
        var comp = game.compost();
        console.log("[" + pad2(turn) + "] tile " + tile + " | no gap fits " + beforeCompost +
          " -> COMPOST | next tile " + comp.dealt + " | score " + game.score +
          " | streak 0 | compost " + game.tokens + "/3");
        if (comp.gameOver) {
          console.log("     ... and " + comp.dealt + " has no gap either. The vine withers.");
        }
        continue;
      }
      game.status = "withered";
      console.log("[" + pad2(turn) + "] tile " + tile + " | no gap fits " + game.word +
        " and no compost remains. The vine withers.");
      break;
    }

    var choice = pickBotMove(game);
    var before = game.word;
    var result = game.tryInsert(choice.position);
    growthLine(turn, before, tile, result, game, result.regainedToken);

    if (result.fullBloom) {
      console.log("     *** FULL BLOOM! Ten letters and +250 bonus. The garden cheers. ***");
      break;
    }
    if (game.status === "withered") {
      console.log("     ... next tile " + game.dealt + " is a weed and the compost bin is empty.");
      break;
    }
  }

  if (game.status === "bloom") {
    finalSummary(game, "FULL BLOOM! The vine flowered at ten letters.");
  } else if (game.status === "withered") {
    finalSummary(game, "Game over: the vine withered at " + game.word.length + " letters.");
  } else {
    finalSummary(game, "Demo stopped early at " + game.word.length + " letters.");
  }
  process.exitCode = 0;
}

function interactiveState(game) {
  console.log("");
  console.log("Word: " + spaced(game.word) + "   (" + game.word.length + " letters)   new tile: " + (game.dealt || "-"));
  console.log("Score " + game.score + " | Streak " + game.streak + " | Compost " + game.tokens + "/3");
  if (game.dealt && game.placements().length === 0) {
    console.log("No gap fits " + game.dealt + ". Type 'compost' to burn a token and draw again.");
  }
}

async function runInteractive(seed) {
  console.log("WORDSPROUT -- Grow the word. Don't break it.");
  console.log("");
  console.log("How to play:");
  console.log("  1. Start with a seed word.");
  console.log("  2. Insert each dealt letter anywhere (front, middle, end) so the result is in the garden word list.");
  console.log("  3. Stuck? Type 'compost' to spend a token and draw again. You have 3 tokens.");
  console.log("  4. Every 4 growths restores a token (max 3). Ten letters is FULL BLOOM (+250).");
  console.log("Type the whole new word, 'compost', or 'quit'.");
  console.log("");

  var rng = seed == null ? makeLcg(randomSeed()) : makeLcg(seed);
  var game = SproutCore.createGame(rng);
  var rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  var summaryPrinted = false;

  interactiveState(game);
  process.stdout.write("> ");

  for await (const rawLine of rl) {
    var line = String(rawLine).trim();
    var lower = line.toLowerCase();

    if (!line) {
      console.log("Nothing planted. Type a word, 'compost', or 'quit'.");
      process.stdout.write("> ");
      continue;
    }

    if (lower === "quit" || lower === "q") {
      finalSummary(game, "You stopped tending the vine at " + game.word.length + " letters.");
      summaryPrinted = true;
      break;
    }

    if (lower === "compost" || lower === "c") {
      var compResult = game.compost();
      if (!compResult.ok) {
        if (compResult.reason === "no-tokens") {
          console.log("No compost tokens left. This tile has to find a gap.");
        } else {
          console.log("The game is already over.");
        }
      } else {
        console.log("Composted " + compResult.burned + ". New tile: " + compResult.dealt + ".");
        if (compResult.gameOver) {
          console.log("No compost left and " + compResult.dealt + " has no gap. The vine withers.");
        }
      }
    } else {
      var before = game.word;
      var insertedTile = game.dealt;
      var growResult = game.tryWord(line);
      if (growResult.ok) {
        console.log(before + " + " + insertedTile + " -> " + growResult.word + "! +" + growResult.points +
          " points. Score " + game.score + ", streak " + game.streak + ".");
        if (growResult.regainedToken) console.log("A fresh compost token sprouts back.");
        if (growResult.fullBloom) console.log("*** FULL BLOOM! +250 bonus. The vine flowers. ***");
      } else if (growResult.reason === "not-word") {
        console.log('"' + spaced(growResult.attempted) + '" isn\'t in the garden word list. Try another placement.');
      } else if (growResult.reason === "shape") {
        console.log("That is not " + spaced(game.word) + " with exactly one " + game.dealt + " added.");
      } else {
        console.log("That move is not available right now.");
      }
    }

    if (game.status !== "playing") {
      if (game.status === "bloom") {
        finalSummary(game, "FULL BLOOM! The vine flowered at ten letters.");
      } else {
        finalSummary(game, "Game over: the vine withered at " + game.word.length + " letters.");
      }
      summaryPrinted = true;
      break;
    }

    interactiveState(game);
    process.stdout.write("> ");
  }

  rl.close();
  if (!summaryPrinted) {
    finalSummary(game, "Input closed. The vine rests at " + game.word.length + " letters.");
  }
  process.exitCode = 0;
}

// ---------------------------------------------------------------------------
// Hand-in: copy game/ and screenshots/ to the output directory, write dossier.json
// ---------------------------------------------------------------------------

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn() {
  const here = fileURLToPath(new URL('.', import.meta.url));
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
    return true;
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(refusalReport(out, 'game', caps, err));
    process.exitCode = 1;
    return false;
  }
}

// ---- dossier refusals: this block is the same in every make.fun game and app kit's main.ts ----

// Every refusal buildDossier would make of dir under caps, one line each, where buildDossier itself stops at the
// first: a cap (dossier cap:) with the path over it and what was measured, a count or bytes, or another rule a file
// breaks (dossier:). root is the directory the kit hands in, game or app. It reads only directory listings and each
// screenshot's first 8 bytes.
function dossierRefusals(dir, root, caps) {
  const found = [];
  const n = (v) => v.toLocaleString('en-US');
  const cap = (k) => caps[`${root}_${k}`];
  const isDirectory = (path) => {
    try {
      return lstatSync(path).isDirectory();
    } catch {
      return false;
    }
  };
  const listing = (path, shown) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };

  // The tree, walked as buildDossier walks it: every file, directory and link is an entry, and the files' sizes are summed.
  const treeDir = join(dir, root);
  const maxEntries = cap('max_files') ?? Infinity;
  const maxTreeBytes = cap('max_bytes') ?? Infinity;
  const maxPathBytes = cap('path_max_bytes') ?? GAME_PATH_MAX_BYTES;
  if (!isDirectory(treeDir)) found.push(`dossier: ${root}/ is missing or not a directory (it is a directory of static files, its index.html at its root)`);
  else {
    const files = [];
    const directories = [];
    const longPaths = [];
    // The entries in each directory at the tree's root, at any depth: where a count over the cap comes from.
    const under = new Map();
    let entries = 0;
    const stack = [''];
    while (stack.length > 0) {
      const rel = stack.pop();
      for (const e of listing(rel === '' ? treeDir : join(treeDir, rel), rel === '' ? `${root}/` : `${root}/${rel}/`)) {
        const path = rel === '' ? e.name : `${rel}/${e.name}`;
        const pathBytes = Buffer.byteLength(path);
        if (pathBytes > maxPathBytes) longPaths.push(`dossier cap: ${root}/${path} is a path of ${n(pathBytes)} bytes (max ${n(maxPathBytes)})`);
        entries++;
        const top = path.split('/')[0];
        const st = lstatSync(join(treeDir, path));
        if (st.isDirectory()) {
          directories.push(path);
          stack.push(path);
        } else if (st.isFile()) files.push({ path, bytes: st.size });
        else found.push(`dossier: ${root}/${path} is a symbolic link or special file (${root}/ holds plain files and directories only)`);
        if (rel !== '') under.set(top, (under.get(top) ?? 0) + 1);
      }
    }
    found.push(...longPaths.slice(0, 5));
    if (longPaths.length > 5) found.push(`dossier cap: ... and ${n(longPaths.length - 5)} more paths under ${root}/ over ${n(maxPathBytes)} bytes`);
    if (entries > maxEntries) {
      const most = [...under].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([top, count]) => `${root}/${top}/ (${n(count)})`);
      found.push(`dossier cap: ${root}/ has ${n(entries)} files and directories (max ${n(maxEntries)})${most.length > 0 ? `; the most in ${most.join(', ')}` : ''}`);
    }
    const total = files.reduce((sum, f) => sum + f.bytes, 0);
    if (total > maxTreeBytes) {
      const largest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => `${root}/${f.path} (${n(f.bytes)} bytes)`);
      found.push(`dossier cap: ${root}/'s files come to ${n(total)} bytes (max ${n(maxTreeBytes)}); the largest: ${largest.join(', ')}`);
    }
    const index = files.find((f) => f.path === 'index.html');
    if (directories.includes('index.html')) found.push(`dossier: ${root}/index.html is a directory, not the page`);
    else if (index === undefined) found.push(`dossier: ${root}/index.html is missing (the page a browser opens, at ${root}/'s root)`);
    else if (index.bytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: ${root}/index.html is ${n(index.bytes)} bytes (max ${n(INDEX_HTML_MAX_BYTES)})`);
  }

  // screenshots/: its plain files whose names do not start with '.', in name order, as buildDossier reads them.
  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDirectory(shotsDir)) found.push('dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)');
  else {
    const shots = listing(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image (the first by name is the cover)');
    if (shots.length > maxShots) found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max ${n(maxShots)}): ${shots.join(', ')}`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
      const bytes = lstatSync(path).size;
      if (bytes > maxShotBytes) found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max ${n(maxShotBytes)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`);
      }
    }
  }
  return found;
}

// What main.ts prints on stderr when buildDossier refuses: every refusal dossierRefusals finds, then buildDossier's own words.
function refusalReport(dir, root, caps, err) {
  let found = [];
  try {
    found = dossierRefusals(dir, root, caps);
  } catch {
    // A file that went away mid-walk: buildDossier's own words below still name what it refused.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}

if (handIn()) {
  var cliOptions = parseArgs(process.argv.slice(2));
  if (cliOptions.demo || !process.stdin.isTTY) {
    runDemo(cliOptions.seed == null ? 20261204 : cliOptions.seed);
  } else {
    runInteractive(cliOptions.seed).catch(function (err) {
      console.error("WORDSPROUT hit an unexpected snag: " + (err && err.message ? err.message : err));
      process.exitCode = 1;
    });
  }
}
