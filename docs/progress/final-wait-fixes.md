# final: wait for mobile fix agents

- 14:13: started polling. Retried attempts share one journal key, and the earlier attempts were interrupted and never wrote a result, so a key counts as done once any attempt for it has a result. Also waiting until no src file outside home/, motion/ or globals.css has changed for 4 minutes.
- 14:13: pending fa:fix-m2, m3, m4, m5, wiring-misc. m1a and m1b are done.
- 14:40: READY. All 7 fa:fix-* keys have results (m1a, m1b, m2, m3, m4, m5, wiring-misc). No src file outside home/, motion/ or globals.css has changed for 4 minutes.
