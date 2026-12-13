import { useTranslation } from "react-i18next";
import { Timer } from "lucide-react";
import { Dropdown } from "../common";
import { DropdownCheckItem } from "../common/dropdown";
import type { SetString } from "../../types";

// Common time controls, in minutes and seconds of increment
const PRESETS: [number, number][] = [
  [3, 2], [5, 3], [10, 0], [10, 5], [15, 10], [25, 10], [30, 0], [30, 30], [45, 15], [60, 30], [90, 30]
];

// The PGN TimeControl tag: seconds plus increment, "-" for no clock and "?" for not chosen
export const UNKNOWN_TIME_CONTROL = "?";
const NO_CLOCK = "-";

const tag = ([minutes, increment]: [number, number]): string => `${minutes * 60}+${increment}`;
const name = ([minutes, increment]: [number, number]): string => `${minutes}+${increment}`;

// The broadcast game's time control, which goes in the PGN so Lichess can work out the clocks from each move's time
const TimeControlButton = ({ timeControl, setTimeControl, disabled = false }: {
  timeControl: string,
  setTimeControl: SetString,
  disabled?: boolean
}) => {
  const { t } = useTranslation();
  const preset = PRESETS.find((p) => tag(p) === timeControl);
  const label = (preset !== undefined) ? t("timeControl.selected", { name: name(preset) })
    : (timeControl === NO_CLOCK) ? t("timeControl.selected", { name: t("timeControl.none") })
    : t("timeControl.select");

  return (
    <Dropdown icon={Timer} label={label} disabled={disabled}>
      <DropdownCheckItem kind="radio" checked={timeControl === NO_CLOCK} onClick={() => setTimeControl(NO_CLOCK)}>
        {t("timeControl.none")}
      </DropdownCheckItem>
      {PRESETS.map((p) =>
        <DropdownCheckItem key={tag(p)} kind="radio" checked={timeControl === tag(p)} onClick={() => setTimeControl(tag(p))}>
          {name(p)}
        </DropdownCheckItem>
      )}
    </Dropdown>
  );
};

export default TimeControlButton;
