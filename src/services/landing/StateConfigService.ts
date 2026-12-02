import stateConfigData from "../../JSONS/stateConfig.json";

export interface StateConfig {
  center_categoryRandered: boolean;
  center_working_placeRandered: boolean;
  toolTipDisplayRandered: boolean;
  center_applicant_educationRandered: boolean;
  regn_page_father_nameRandered: boolean;
  gstApplicable: boolean;
  gstMandatory: boolean;
  centre_security_fees: boolean;
  center_applicant_experienceRandered: boolean;
  owcatg: boolean;
  person_address_other_state: boolean;
  driver_license: boolean;
  computer_hardware: boolean;
  software_os: boolean;
  offices: string[];
}


export const getStateConfiguration = async (stateName: string): Promise<StateConfig> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const configMap: Record<string, StateConfig> = stateConfigData;
      const config = configMap[stateName.toUpperCase()] || configMap["DEFAULT"];
      resolve(config);
    }, 300);
  });
};
