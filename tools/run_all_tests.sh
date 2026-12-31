#!/bin/sh
# Runs every check for the site (the same ones GitHub runs on each push, see .github/workflows/tests.yml).
#   sh tools/run_all_tests.sh
# jsdom + acorn (for the account, old-browser and book-page checks) and Playwright with Chromium (for the browser check) are installed with
#   npm i -D jsdom acorn playwright && npx playwright install chromium
# Without them those checks are skipped and the rest still run.
cd "$(dirname "$0")/.." || exit 1
fail=0
# every check has a time limit (seconds), so a stuck one fails instead of hanging the run
LIMIT=${TEST_LIMIT:-240}
lim() {
  if command -v timeout >/dev/null 2>&1; then timeout "$LIMIT" "$@"
  else perl -e 'alarm shift; exec @ARGV or die "cannot run $ARGV[0]"' "$LIMIT" "$@"; fi
}
said() {   # name, exit code, output
  if [ "$2" -eq 124 ] || [ "$2" -eq 142 ]; then printf "%s: TIMED OUT after %ss\n" "$1" "$LIMIT"
  else printf "%s: %s\n" "$1" "$(printf "%s" "$3" | tail -1)"; fi
  [ "$2" -eq 0 ] || { fail=1; printf "%s\n" "$3" | grep -E "FAIL|ERROR|TIMED OUT" | cut -c1-300 | head -10; }   # what went wrong
}
run() {
  out=$(lim node "tools/$1.js" 2>&1)
  said "$1" $? "$out"
}
if [ "$1" = "--one" ]; then   # one browser check: name, then its argument if it has one
  out=$(lim node "tools/$2.js" $3 2>&1); said "$2${3:+ $3}" $? "$out"; exit $fail
fi
out=$(python3 tools/pack_voice.py --check 2>&1); said pack_voice $? "$out"
for t in local_fonts_test next_book_test first_visit_test report_card_test subject_outfits_test weekly_themes_test book_finder_test parent_report_test sightwords_test badges_test state_sync_test error_report_test festival_test daily_goals_test game_progress_test; do run $t; done
out=$(lim node tools/build_search_index.js --check 2>&1); said search_index_check $? "$out"
out=$(lim python3 tools/site_audit_test.py 2>&1); said site_audit_test $? "$out"
out=$(lim python3 tools/revoice_pages_test.py 2>&1); said revoice_pages_test $? "$out"
out=$(lim python3 tools/fix_pauses_test.py 2>&1); said fix_pauses_test $? "$out"
if node -e 'require.resolve("jsdom");require.resolve("acorn")' >/dev/null 2>&1; then
  for t in account_test legacy_syntax_check book_load_test; do run $t; done
else
  echo "account_test, legacy_syntax_check, book_load_test: skipped (jsdom / acorn are not installed)"
fi
if node -e 'require.resolve(process.env.PLAYWRIGHT || "playwright")' >/dev/null 2>&1; then
  # TEST_JOBS=2 runs two browser checks at a time (the same checks, about half the time); the default is one at a time
  printf '%s\n' stage_games_check finder_typing_check english_skills_check parts_of_speech_check plurals_check irregular_verbs_check \
    verb_tenses_check abstract_nouns_check subject_verb_check pronoun_agreement_check "joining_words_check 1" "joining_words_check 2" \
    sentence_train_check movie_house_check post_office_check comic_studio_check lost_found_check tail_shop_check \
    "grade4_levels_check 1" "grade4_levels_check 2" "kinder_levels_check 1" "kinder_levels_check 2" "kinder_levels_check 3" "kinder_levels_check 4" "kinder_levels_check 5" "kinder_levels_check 6" "kinder_levels_check 7" "kinder_levels_check 8" "kinder_levels_check 9" "kinder_levels_check 10" "kinder_levels_check 11" "kinder_levels_check 12" "kinder_levels_check 13" "kinder_levels_check 14" "kinder_levels_check 15" "kinder_levels_check 16" "kinder_levels_check 17" "kinder_levels_check 18" \
    "grade1_levels_check 1" "grade1_levels_check 2" "grade1_levels_check 3" "grade1_levels_check 4" "grade1_levels_check 5" "grade1_levels_check 6" "grade1_levels_check 7" "grade1_levels_check 8" "grade1_levels_check 9" "grade1_levels_check 10" "grade1_levels_check 11" "grade1_levels_check 12" "grade1_levels_check 13" "grade1_levels_check 14" "grade1_levels_check 15" "grade1_levels_check 16" "grade1_levels_check 17" "grade1_levels_check 18" "grade1_levels_check 19" "grade1_levels_check 20" "grade1_levels_check 21" "grade1_levels_check 22" "grade1_levels_check 23" "grade2_levels_check 1" "grade2_levels_check 2" "grade2_levels_check 3" "grade2_levels_check 4" "grade2_levels_check 5" "grade2_levels_check 6" "grade2_levels_check 7" "grade2_levels_check 8" "grade2_levels_check 9" "grade2_levels_check 10" "grade2_levels_check 11" "grade2_levels_check 12" "grade2_levels_check 13" "grade2_levels_check 14" "grade2_levels_check 15" "grade2_levels_check 16" "grade2_levels_check 17" "grade2_levels_check 18" "grade2_levels_check 19" "grade2_levels_check 20" "grade2_levels_check 21" "voice_pack_test" "voice_tap_check 0/2" "voice_tap_check 1/2" "game_phrases --check" | xargs -P "${TEST_JOBS:-1}" -L 1 sh tools/run_all_tests.sh --one || fail=1
else
  echo "stage_games_check, game_phrases_check: skipped (Playwright is not installed)"
fi
[ $fail -eq 0 ] && echo "all checks passed" || echo "SOME CHECKS FAILED"
exit $fail
